"""Build ISE291/bank.js from the official Final Practice booklet.

    python tools/extract_pdf.py originals/ISE291_Final_Practice_Questions.pdf /tmp/draft.json
    python tools/build_bank.py /tmp/draft.json originals/ISE291_Final_Practice_Questions.pdf

The extractor gets plain prose, inline code and code blocks right. Everything the PDF
text layer garbles (math, tables, shared data blocks, fill-in blanks) is written out
by hand below and checked against the rendered booklet pages.
"""
import json, re, sys
import pymupdf
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # for explanations.py next to this script

BLANK = '<span class="q-blank"></span>'
FIG = lambda name, alt: f'<figure class="m2-fig"><img src="figures/bank/{name}.png" alt="{alt}" loading="lazy"></figure>'

def table(head, rows, cls='q-table', bold_first=False):
    h = ''.join(f'<th>{c}</th>' for c in head)
    b = ''.join('<tr>' + ''.join((f'<th>{c}</th>' if (bold_first and i == 0) else f'<td>{c}</td>') for i, c in enumerate(r)) + '</tr>' for r in rows)
    return f'<table class="{cls}"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table>'

# ---------------------------------------------------------------- sections / concepts
TOPICS = {
    6: 'Exploratory Data Analysis',
    7: 'Linear Regression',
    8: 'Basic Classification Methods',
    9: 'Basic Clustering Methods',
}
# sec code -> (topic, title, [(concept label, [question numbers])])
SECTIONS = [
    ('T6.1', 6, 'Types of analytics', [('Descriptive, diagnostic, mechanistic, prescriptive', [1, 2, 3, 4])]),
    ('T6.2', 6, 'Correlation', [('Interpreting Pearson r', [5, 8]), ('Correlation matrix & df.corr()', [6, 7])]),
    ('T6.3', 6, 'Principal component analysis', [('What PCA does', [9, 10]), ('Number & shape of PCs', [11, 12]),
                                                 ('PCA attributes in scikit-learn', [13, 14]), ('PCA pitfalls: scaling & output column', [15, 16, 17])]),
    ('T6.4', 6, 'Crosstabs & pivot tables', [('pd.crosstab', [18, 19]), ('pivot_table', [20, 21])]),
    ('T6.5', 6, 'Data visualization', [('Seaborn categorical plots', [22, 23, 24]), ('Pair plots & relplot', [25, 29]),
                                        ('Choosing a plot', [26, 27]), ('Reading violin plots', [28])]),
    ('T7.1', 7, 'SISO linear regression', [('Correlation vs regression', [30, 31]), ('Coefficients & predictions', [32, 33, 35, 58]),
                                           ('Least squares & error', [34, 36, 37])]),
    ('T7.2', 7, 'Gradient descent', [('Update rules & step size', [38, 39, 40]), ('Batch vs stochastic', [41])]),
    ('T7.3', 7, 'MISO regression (closed form)', [('Parameters & coef_', [42, 43]), ('Closed-form OLS in NumPy', [44, 45])]),
    ('T7.4', 7, 'Ridge & Lasso', [('Ridge closed form & shrinkage', [46, 48, 50]), ('Ridge vs Lasso vs OLS', [47, 49, 51])]),
    ('T7.5', 7, 'Over-fitting & cross-validation', [('Over-fitting & data leakage', [52, 57]), ('Cross-validation methods', [53, 54]),
                                                     ('RidgeCV & LassoCV', [55, 56])]),
    ('T8.1', 8, 'Classification basics', [('Supervised learning & nomenclature', [59, 60, 61])]),
    ('T8.2', 8, 'Entropy & information gain', [('Entropy', [62, 63, 64, 65]), ('Information gain (DF_C)', [66, 67, 68])]),
    ('T8.3', 8, 'Decision trees & rules', [('Reading the tree (Figure 1)', [69, 70, 71, 72, 73]), ('Rule support & accuracy', [74, 75])]),
    ('T8.4', 8, 'Ensembles: random forest & AdaBoost', [('Random forest voting & bagging', [76, 79, 80]), ('AdaBoost', [77, 78, 82, 83, 84]),
                                                         ('Bagging vs boosting, limitations', [81, 85, 86])]),
    ('T8.5', 8, 'Confusion matrix & metrics', [('Confusion matrix', [87, 91, 92]), ('Sensitivity, precision, balanced accuracy', [88, 89, 90]),
                                                ('Imbalanced data & choosing a metric', [93, 94])]),
    ('T9.1', 9, 'Clustering basics', [('Supervised vs unsupervised; goal of clustering', [95, 96, 97])]),
    ('T9.2', 9, 'Hierarchical clustering', [('Linkage rules (distance matrix)', [98, 99, 100, 105]),
                                            ('Reading dendrograms', [101, 102, 103, 106, 107]), ('Dendrogram code', [104])]),
    ('T9.3', 9, 'K-means', [('Choosing K & K-means steps', [108, 110, 111]), ('Scaling & scikit-learn API', [109, 112, 113])]),
    ('T9.4', 9, 'Cluster validation', [('Internal vs external indices', [114, 115, 116, 117]), ('Reading index plots', [118, 119, 120])]),
]

# ---------------------------------------------------------------- shared data blocks
DF_A = table(['', 'job', 'education', 'balance', 'subscribed'], [
    [0, 'admin', 'secondary', 1200, 'no'], [1, 'student', 'secondary', 300, 'yes'], [2, 'technician', 'tertiary', 2500, 'yes'],
    [3, 'admin', 'tertiary', 1800, 'no'], [4, 'technician', 'secondary', 900, 'no'], [5, 'student', 'tertiary', 450, 'yes'],
    [6, 'technician', 'secondary', 1100, 'yes'], [7, 'admin', 'secondary', 600, 'no'], [8, 'student', 'secondary', 150, 'no'],
    [9, 'technician', 'tertiary', 3000, 'yes']])

_dfc = [('Yes', 'High', 'Yes', 'Yes'), ('Yes', 'Medium', 'No', 'Yes'), ('Yes', 'Low', 'Yes', 'No'), ('Yes', 'High', 'No', 'Yes'),
        ('Yes', 'Medium', 'Yes', 'Yes'), ('Yes', 'Low', 'No', 'No'), ('No', 'High', 'Yes', 'Yes'), ('No', 'Medium', 'No', 'No'),
        ('No', 'Low', 'No', 'No'), ('No', 'High', 'No', 'No'), ('No', 'Medium', 'Yes', 'No'), ('Yes', 'High', 'Yes', 'Yes')]
_yn = {'No': 0, 'Yes': 1}; _cg = {'Low': 0, 'Medium': 1, 'High': 2}
DF_C_TABLES = ('<div class="q-table-pair">'
               '<div><div class="q-table-cap">DF_C (original)</div>' +
               table(['Record', 'Intern', 'CGPA', 'Club', 'Placed'], [[i + 1, *r] for i, r in enumerate(_dfc)]) + '</div>'
               '<div><div class="q-table-cap">DF_C (encoded)</div>' +
               table(['Record', 'Intern', 'CGPA', 'Club', 'Placed'],
                     [[i + 1, _yn[a], _cg[b], _yn[c], _yn[d]] for i, (a, b, c, d) in enumerate(_dfc)]) + '</div></div>')

EXPORT_TEXT = {
    'RF Tree 1': "|--- Club <= 0.50\n|   |--- CGPA <= 0.50\n|   |   |--- class: No\n|   |--- CGPA >  0.50\n|   |   |--- class: Yes\n|--- Club >  0.50\n|   |--- CGPA <= 1.00\n|   |   |--- class: No\n|   |--- CGPA >  1.00\n|   |   |--- class: Yes",
    'RF Tree 2': "|--- Intern <= 0.50\n|   |--- CGPA <= 1.50\n|   |   |--- class: No\n|   |--- CGPA >  1.50\n|   |   |--- class: Yes\n|--- Intern >  0.50\n|   |--- CGPA <= 0.50\n|   |   |--- class: No\n|   |--- CGPA >  0.50\n|   |   |--- class: Yes",
    'RF Tree 3': "|--- Intern <= 0.50\n|   |--- Club <= 0.50\n|   |   |--- class: No\n|   |--- Club >  0.50\n|   |   |--- class: Yes\n|--- Intern >  0.50\n|   |--- class: Yes",
    'Stump 1 ($\\alpha = 1.10$)': "|--- CGPA <= 0.50\n|   |--- class: No\n|--- CGPA >  0.50\n|   |--- class: Yes",
    'Stump 2 ($\\alpha = 1.61$)': "|--- Intern <= 0.50\n|   |--- class: No\n|--- Intern >  0.50\n|   |--- class: Yes",
    'Stump 3 ($\\alpha = 1.61$)': "|--- CGPA <= 1.50\n|   |--- class: No\n|--- CGPA >  1.50\n|   |--- class: Yes",
}
def _h(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
EXPORT_HTML = '<div class="q-export-grid">' + ''.join(
    f'<div><div class="q-table-cap">{k}</div><pre><code>{_h(v)}</code></pre></div>' for k, v in EXPORT_TEXT.items()) + '</div>'

DFC_INTRO = ('<p>Questions 66–77 refer to DF_C below: 12 graduating students, their features <code>Intern</code> (internship experience), '
             '<code>CGPA</code> level and <code>Club</code> (club membership), and the label <code>Placed</code>. The data were encoded with '
             '<code>Intern</code>, <code>Club</code>, <code>Placed</code>: No→0, Yes→1 and <code>CGPA</code>: Low→0, Medium→1, High→2. '
             "A decision tree was trained on the encoded data with <code>DecisionTreeClassifier(criterion='entropy', random_state=0)</code> (Figure 1).</p>"
             + DF_C_TABLES + FIG('dfc_tree', 'Figure 1: decision tree for DF_C')
             + '<p class="q-fig-cap">Figure 1: decision tree for DF_C (left branch = condition True).</p>'
             + r'<p>Use $E(A) = -\sum_{i=1}^{k} p_i \log_2 p_i$ and $E(A \mid B) = \sum_{j=1}^{s} p_j\, E(A_j)$.</p>')
RF_INTRO = ('<p><strong>Random forest and AdaBoost for DF_C.</strong> A random forest with 3 trees (<code>max_depth=2</code>) and an AdaBoost '
            'model with 3 decision stumps (<code>learning_rate=1</code>) were trained on the encoded DF_C. The trees are drawn below (left branch = '
            'condition True; only the split conditions and the leaf classes are shown), followed by the same rules printed with <code>export_text</code>.</p>'
            + FIG('rf_adaboost_trees', 'Random forest trees 1-3 and AdaBoost stumps 1-3') + EXPORT_HTML)

CONTEXTS = {
    'DF_A': ('Questions 19–22: DF_A (ten bank customers)', '<p>Questions 19–22 refer to the DataFrame <code>df</code> below (DF_A, ten bank customers).</p>' + DF_A, range(19, 23)),
    'DF_C': ('Questions 66–77: DF_C and its decision tree', DFC_INTRO, range(66, 78)),
    'CM': ('Questions 88–90: confusion matrix', '<p>Questions 88–90 refer to the following confusion matrix of a binary classifier (<strong>rows = predicted</strong>, columns = actual, as in the lecture notes):</p>'
           + table(['', 'Actual Positive', 'Actual Negative'], [['Predicted Positive', 40, 10], ['Predicted Negative', 20, 30]], bold_first=True), range(88, 91)),
    'DIST': ('Questions 98–100: distance matrix of five points', '<p>Questions 98–100 refer to the following Euclidean distance matrix of five points:</p>'
             + table(['', 'P1', 'P2', 'P3', 'P4', 'P5'], [['P1', 0, 9, 4, 7, 14], ['P2', 9, 0, 6, 3, 11], ['P3', 4, 6, 0, 8, 5], ['P4', 7, 3, 8, 0, 12], ['P5', 14, 11, 5, 12, 0]], bold_first=True), range(98, 101)),
    'TEN': ('Questions 101–104: ten-point data set', '<p>Questions 101–104 refer to the scatter plot of a two-column data set (10 records) and its dendrogram (complete linkage, Euclidean distance):</p>'
            + FIG('ten_point', 'Scatter plot of ten points and its dendrogram'), range(101, 105)),
    'EIGHT': ('Questions 107–108: eight-point data set', '<p>Questions 107–108 refer to the scatter plot below and the four dendrograms (complete linkage). The four dendrograms have the same shape but different leaf labels.</p>'
              + FIG('eight_point', 'Scatter plot of eight points and four candidate dendrograms'), range(107, 109)),
    'IDX': ('Questions 118–120: cluster validation indices', '<p>Questions 118–120 refer to the figure below. K-means was run for $K = 2, \\dots, 10$ on a data set whose true labels are known, and four validation indices were plotted:</p>'
            + FIG('validation_indices', 'SI, DBI, ARI and NMI plotted for K = 2 to 10'), range(118, 121)),
}

# ---------------------------------------------------------------- hand-checked overrides
B = lambda i: f'$\\beta_{i}$'
S, C = 'stem', 'choices'
OVR = {
    5: {S: 'The Pearson correlation coefficient between <em>hours of TV per day</em> and <em>exam score</em> for a group of students is $r = -0.92$. Which interpretation is correct?',
        C: ['There is a strong positive relationship, because $|r|$ is close to 1.',
            'There is a strong negative linear relationship: students who watch more TV tend to have lower scores.',
            'There is no relationship between the two variables, because $r$ is negative.',
            'There is a weak negative relationship, because $r$ is less than zero.',
            '92% of the variation in exam score is explained by hours of TV.']},
    6: {S: 'The Pearson correlation matrix of four numerical columns of a student data set is shown below. Which pair of columns has the <em>strongest</em> linear relationship?'
           + table(['', '<code>study_hours</code>', '<code>sleep_hours</code>', '<code>screen_time</code>', '<code>score</code>'], [
               ['<code>study_hours</code>', '1.00', '−0.30', '−0.55', '0.71'], ['<code>sleep_hours</code>', '−0.30', '1.00', '0.10', '0.25'],
               ['<code>screen_time</code>', '−0.55', '0.10', '1.00', '−0.84'], ['<code>score</code>', '0.71', '0.25', '−0.84', '1.00']])},
    8: {S: 'A student reports that the Pearson correlation coefficient between two numerical columns is $r = 1.35$. What is the correct conclusion?',
        C: ['About 135% of the variation in one column is explained by the other.',
            'The relationship is stronger than a perfect correlation of $r = 1$.',
            'There is an error in the calculation, because $r$ must lie between $-1$ and $+1$.',
            'The two columns have a very strong positive linear relationship.',
            'The two columns have a weak relationship, because $r$ is not between 0 and 1.']},
    28: {S: 'The violin plots below show the <code>age</code> of bank customers who did (<code>yes</code>) and did not (<code>no</code>) subscribe to a deposit. Which conclusion is best supported by the plots?'
            + FIG('q28_violin', 'Violin plots of age for subscribed = no and yes')},
    31: {S: 'The correlation between <em>Attitude</em> and <em>Score</em> of last semester’s students is $r = 0.94$. Can you estimate the score of a new student whose attitude is 74 using this correlation value only?',
         C: ['No. A prediction is only possible when $r$ is negative.', 'Yes. The estimated score is the mean score multiplied by $r$.',
             'Yes. Because $r$ is close to 1, the score equals the attitude, 74.', 'Yes. The estimated score is $0.94 \\times 74 = 69.6$.',
             'No. Correlation gives the strength and direction of the relationship, but not an equation from which a score can be computed.']},
    32: {S: 'For a SISO linear regression $y = \\beta_0 + \\beta_1 x$, use $\\beta_1 = r\\,\\dfrac{sd_y}{sd_x}$ and $\\beta_0 = \\bar{y} - \\beta_1 \\bar{x}$. '
            'If $r = 0.8$, $\\bar{x} = 5$, $\\bar{y} = 40$, $sd_x = 2$ and $sd_y = 5$, what are the coefficients?',
         C: ['$\\beta_0 = -30,\\ \\beta_1 = 2$', '$\\beta_0 = 30,\\ \\beta_1 = 2$', '$\\beta_0 = 40,\\ \\beta_1 = 0.8$',
             '$\\beta_0 = 38.4,\\ \\beta_1 = 0.32$', '$\\beta_0 = 10,\\ \\beta_1 = 6$']},
    33: {S: 'A SISO linear regression model is $\\hat{y} = 12 + 2.5x$. If the input $x$ increases by 1 unit, how does the predicted output change?'},
    34: {S: f'The ordinary least squares (OLS) regression line is the line for which the {BLANK}.'},
    35: {S: 'A SISO model was trained and its coefficients were printed with the code below. The output is <code>[2.5] 12.0</code>. What is the predicted $y$ for $x = 8$?'
            "<pre><code>reg = LinearRegression().fit(df[['x']], df['y'])\nprint(reg.coef_, reg.intercept_)</code></pre>"},
    36: {S: 'For the five observations below, the fitted least-squares line $\\hat{y} = \\beta_0 + \\beta_1 x$, with '
            '$\\beta_1 = \\dfrac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}$ and $\\beta_0 = \\bar{y} - \\beta_1 \\bar{x}$, is:'
            + table(['$x$', 1, 2, 3, 4, 5], [['$y$', 2, 4, 5, 4, 5]], cls='q-table q-table-row', bold_first=True),
         C: ['$\\hat{y} = 2.2 + 0.77x$', '$\\hat{y} = 4 + 0.6x$', '$\\hat{y} = 0.6 + 2.2x$', '$\\hat{y} = -2.2 + 0.6x$', '$\\hat{y} = 2.2 + 0.6x$']},
    37: {S: 'A SISO model has $\\beta_0 = 2$ and $\\beta_1 = 1.5$. Using the error function '
            '$\\epsilon = \\frac{1}{n}\\sum_{i=1}^{n} \\big((\\beta_1 x_i + \\beta_0) - y_i\\big)^2$, what is the error for the data below?'
            + table(['$x$', 1, 2, 3, 4], [['$y$', 4, 5, 6, 9]], cls='q-table q-table-row', bold_first=True)},
    38: {S: 'Gradient descent is used for SISO regression on the data $x = [1, 2, 3]$, $y = [2, 4, 6]$, with the update rules '
            '$\\beta_1^{new} = \\beta_1^{old} - \\lambda \\frac{2}{n} \\sum \\big((\\beta_1^{old} x_i + \\beta_0^{old}) - y_i\\big) x_i$ and '
            '$\\beta_0^{new} = \\beta_0^{old} - \\lambda \\frac{2}{n} \\sum \\big((\\beta_1^{old} x_i + \\beta_0^{old}) - y_i\\big)$. '
            'Starting from $\\beta_0 = \\beta_1 = 0$ with step size $\\lambda = 0.1$, what are $(\\beta_0, \\beta_1)$ after ONE update?',
         C: ['(0.4, 0.933)', '(−0.8, −1.867)', '(0.8, 1.867)', '(2.4, 5.6)', '(8.0, 18.667)']},
    39: {S: 'In gradient descent for linear regression, what is the most likely effect of choosing a step size (learning rate) $\\lambda$ that is too LARGE?',
         'fixE': ('reduces λ', 'reduces $\\lambda$')},
    40: {C: [f'When {B(1)} becomes zero', 'Only when the error becomes exactly zero', 'When the partial derivative becomes negative',
             'When the new error is greater than or equal to the old error', 'After exactly $n$ iterations, where $n$ is the number of records']},
    42: {S: 'A MISO linear regression model with an intercept is built with four input variables $x_1, \\dots, x_4$. How many parameters ($\\beta$ values) must be estimated?'},
    43: {S: '<code>X</code> has four input columns $x_1, x_2, x_3, x_4$ (in this order) and <code>y</code> is the output. What does the following code print?'
            '<pre><code>reg = LinearRegression(fit_intercept=True).fit(X, y)\nprint(reg.coef_[1])</code></pre>',
         C: [f'The value of {B(0)}, the intercept', 'An error, because <code>coef_</code> cannot be indexed',
             f'The value of {B(2)}, the coefficient of $x_2$', f'The value of {B(3)}, the coefficient of $x_3$', f'The value of {B(1)}, the coefficient of $x_1$']},
    44: {'fixB': ('intercept β0', f'intercept {B(0)}'), 'fixD': ('best β values', 'best $\\beta$ values')},
    46: {S: 'Which expression is the closed-form solution of Ridge regression? ($\\mathbf{I}\'$ is the identity matrix with its first diagonal entry set to 0, so that the intercept is not penalized.)',
         C: ['$\\beta^* = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y}$',
             'Ridge regression has no closed-form solution; only Lasso has one.',
             "$\\beta^* = (\\mathbf{X}^T\\mathbf{X} - \\alpha\\mathbf{I}')^{-1}\\mathbf{X}^T\\mathbf{y}$",
             '$\\beta^* = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y} + \\alpha \\sum_j |\\beta_j|$',
             "$\\beta^* = (\\mathbf{X}^T\\mathbf{X} + \\alpha\\mathbf{I}')^{-1}\\mathbf{X}^T\\mathbf{y}$"]},
    48: {S: f'In Ridge regression, as the regularization parameter $\\alpha$ increases, the regression coefficients (other than the intercept) typically {BLANK}.',
         'fixB': ('as soon as α &gt; 1', 'as soon as $\\alpha > 1$')},
    49: {'fixD': ('coefficient α', 'coefficient $\\alpha$')},
    50: {S: f'{BLANK} regression shrinks the coefficient estimates and is especially useful when there are correlated input columns.'},
    55: {S: 'What does the following code accomplish?<pre><code>model = RidgeCV(alphas=[0.1, 1, 10], fit_intercept=False, cv=5).fit(X_train, y_train)\n'
            "y_pred = model.predict(X_test)\nprint('MSE:', mean_squared_error(y_test, y_pred))</code></pre>",
         C: ['It fits Ridge regression with $\\alpha = 10$ only and prints the training MSE.',
             'It fits Ridge regression, selects the best $\\alpha$ from the list by 5-fold cross-validation, predicts the test data and prints the test MSE.',
             'It fits Lasso regression, selects the best $\\alpha$ and prints the test MSE.',
             'It fits an OLS model without an intercept and prints the test MSE.',
             'It computes the correlation matrix and prints the MSE of the correlations.']},
    58: {S: 'The figure shows data and the fitted line of a SISO linear regression model $y = \\beta_0 + \\beta_1 x$. Which statement is TRUE?'
            + FIG('q58_fit', 'Scatter plot with a fitted regression line falling from about 8 at x = 0 to 2 at x = 10'),
         C: ['$\\beta_0 > 0$ and $\\beta_1 > 0$', '$\\beta_0 = 0$ and $\\beta_1 < 0$', '$\\beta_0 > 0$ and $\\beta_1 < 0$',
             '$\\beta_0 < 0$ and $\\beta_1 < 0$', '$\\beta_0 < 0$ and $\\beta_1 > 0$']},
    60: {S: f'In the machine-learning nomenclature used in this course, the input (independent) variables are called {BLANK} and the output (dependent) variable is called the {BLANK}.'},
    63: {S: 'A node contains 8 records of class Yes and 2 records of class No. Using $E(A) = -\\sum_{i=1}^{k} p_i \\log_2 p_i$, what is the entropy of the class label at this node (in bits)?'},
    64: {S: 'A random process has three outcomes (red, blue, green) with probabilities 0.3, 0.3 and 0.4. Using $E(A) = -\\sum_{i=1}^{k} p_i \\log_2 p_i$, the entropy is:'},
    66: {S: 'What is $E(\\text{Placed} \\mid \\text{Intern})$ for DF_C?'},
    67: {S: 'What is the information gain $IG = E(\\text{Placed}) - E(\\text{Placed} \\mid \\text{CGPA})$ for DF_C?'},
    73: {S: 'Using the tree in Figure 1, what is the accuracy on the four test records below?'
            + table(['Record', 'Intern', 'CGPA', 'Club', 'Placed'], [['T1', 'Yes', 'Low', 'No', 'No'], ['T2', 'No', 'High', 'Yes', 'Yes'],
                                                                      ['T3', 'No', 'Medium', 'Yes', 'Yes'], ['T4', 'Yes', 'Medium', 'No', 'Yes']])},
    74: {S: 'The <em>support</em> (coverage) of a rule is the number of records for which it predicts correctly, and its <em>accuracy</em> (confidence) is the support divided by the number of records to which the rule applies. '
            'What are the support and the accuracy of the rule <strong>IF Intern = Yes, THEN Placed = Yes</strong> in DF_C?'},
    75: {S: 'Association rules can predict any attribute, not only the class. Using the definitions of Question 74, what are the support and accuracy of the rule <strong>IF Club = Yes, THEN Intern = Yes</strong> in DF_C?'},
    76: {'fixE': ('tree weights α', 'tree weights $\\alpha$')},
    77: {S: 'Consider the new encoded record <code>Intern = 0, CGPA = 2, Club = 0</code>. AdaBoost predicts the class with the largest total weight $\\sum \\alpha_t$ over the stumps that vote for it. What is the AdaBoost prediction?'},
    82: {'fixE': ('learner weight α', 'learner weight $\\alpha$')},
    83: {S: 'In AdaBoost, the weight $\\alpha$ given to a weak learner in the final vote is HIGHER when the learner:'},
    90: {S: 'Using $BA = \\dfrac{TPR + TNR}{2}$ with $TPR = \\dfrac{TP}{TP + FN}$ and $TNR = \\dfrac{TN}{TN + FP}$, what is the balanced accuracy?'},
    91: {S: 'For a binary problem with positive class 1, the code below prints <code>[[50 10] [ 5 35]]</code>. In scikit-learn’s <code>confusion_matrix</code>, rows are the ACTUAL classes and columns are the PREDICTED classes. How many false negatives are there?'
            '<pre><code>from sklearn.metrics import confusion_matrix\nprint(confusion_matrix(y_test, y_pred))   # labels 0 and 1</code></pre>'},
    92: {S: 'A classifier for three classes A, B and C gives the confusion matrix below (rows = predicted, columns = actual). What is the overall accuracy (number of correct predictions divided by the number of records)?'
            + table(['', 'Actual A', 'Actual B', 'Actual C'], [['Predicted A', 15, 3, 0], ['Predicted B', 2, 20, 1], ['Predicted C', 1, 2, 16]], bold_first=True)},
    97: {'fixE': ('(bottomup)', '(bottom-up)')},
    99: {S: 'Suppose clusters $\\{P1, P4\\}$ and $\\{P3\\}$ exist. What is the distance between them using the complete (MAX) linkage rule?'},
    100: {S: 'Suppose clusters $\\{P1, P3\\}$ and $\\{P5\\}$ exist. What is the distance between them using the single (MIN) linkage rule?'},
    102: {C: ['$\\{P1, P3\\}$ and the remaining eight points', '$\\{P1, \\dots, P7\\}$ and $\\{P8, P9, P10\\}$',
              '$\\{P1, P2, P3, P4\\}$ and $\\{P5, P6, P7, P8, P9, P10\\}$', '$\\{P1, P2, P3, P4, P8, P9, P10\\}$ and $\\{P5, P6, P7\\}$',
              '$\\{P1, \\dots, P4\\}$, $\\{P5, P6, P7\\}$ and $\\{P8, P9, P10\\}$']},
    108: {S: 'Based on the scatter plot, what is the best number of clusters $K$ if you plan to use K-means on this data?'},
    110: {S: 'The one-dimensional data $\\{1, 2, 4, 7, 10, 12\\}$ are clustered with K-means ($K = 2$) starting from the centroids $c_1 = 2$ and $c_2 = 10$. '
             'Each point is assigned to its nearest centroid (distance $|x - c|$), and each new centroid is the mean of the points assigned to it. After one such assignment and update, what are the new centroids?',
          C: ['$c_1 = 2,\\ c_2 = 10$', '$c_1 = 3.5,\\ c_2 = 11$', '$c_1 = 2.33,\\ c_2 = 11$', '$c_1 = 2.33,\\ c_2 = 9.67$', '$c_1 = 1.5,\\ c_2 = 8.25$']},
    111: {'fixE': ('number of clusters K', 'number of clusters $K$')},
    114: {'fixC': ('ranges from −1 to 1', 'ranges from $-1$ to 1')},
    115: {C: ['0.5', '$+\\infty$', '$-1$', '0', '1']},
    120: {'fixC': ('K = 4', '$K = 4$'), 'fixD': ('K = 9', '$K = 9$'), 'fixE': ('K = 4', '$K = 4$'), 'fixB': ('values of K.', 'values of $K$.')},
}

def answer_key(pdf):
    doc = pymupdf.open(pdf)
    for page in reversed(doc):
        t = page.get_text()
        if 'Answer Key' in t:
            return {int(a): b for a, b in re.findall(r'(\d+)\s*:\s*([A-E])', t)}
    raise SystemExit('answer key page not found')

LT = re.compile(r'<(?=[\s=\d])')   # a "<" that cannot start a tag (math such as $\beta_0 < 0$) must be escaped


def fix_lt(h):
    return LT.sub('&lt;', h)


def plain(h):
    return re.sub(r'<[^>]+>', '', h).replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&').strip()


def render_explanation(n, choices):
    from explanations import E
    d = E[n]
    out = ['<div class="ise-walk">',
           '<div class="ise-walk-title">Step-by-step walkthrough</div>',
           f'<p class="ise-walk-idea"><strong>Key idea.</strong> {d["idea"]}</p>',
           '<ol class="ise-walk-steps">' + ''.join(f'<li>{x}</li>' for x in d['steps']) + '</ol>',
           '<div class="ise-walk-sub">Why the other choices are wrong</div>', '<ul class="ise-walk-wrong">']
    for L in 'ABCDE':
        if L not in d['wrong']:
            continue
        w = d['wrong'][L]
        if isinstance(w, tuple):
            label, why = w
        else:
            c = choices['ABCDE'.index(L)]
            label = c if '<pre' not in c and '<table' not in c else plain(c)
            why = w
        out.append(f'<li><span class="ise-walk-opt">{label}</span> <span class="ise-walk-why">{why}</span></li>')
    out.append('</ul>')
    if d.get('tip'):
        out.append(f'<p class="ise-walk-tip"><strong>Exam tip.</strong> {d["tip"]}</p>')
    out.append('</div>')
    return fix_lt(''.join(out))


def main(draft_path, pdf):
    draft = {q['n']: q for q in json.load(open(draft_path))}
    key = answer_key(pdf)
    assert sorted(key) == list(range(1, 121)), 'answer key incomplete'
    sec_of, concept_of = {}, {}
    for code, topic, title, concepts in SECTIONS:
        for ci, (label, nums) in enumerate(concepts):
            for n in nums:
                assert n not in sec_of, f'Q{n} placed twice'
                sec_of[n] = (code, topic, title); concept_of[n] = (f'{code}-c{ci + 1}', label)
    missing = [n for n in range(1, 121) if n not in sec_of]
    assert not missing, f'questions without a section: {missing}'
    ctx_of = {n: k for k, (_, _, rng) in CONTEXTS.items() for n in rng}
    RF_QS = {76, 77}
    out = []
    for n in range(1, 121):
        d = draft[n]; o = OVR.get(n, {})
        stem = o.get(S, d['stem']); choices = list(o.get(C, d['choices']))
        for i, L in enumerate('ABCDE'):
            if 'fix' + L in o:
                a, b = o['fix' + L]; assert a in choices[i], (n, L, a); choices[i] = choices[i].replace(a, b)
        assert len(choices) == 5 and all(c.strip() for c in choices), n
        stem = fix_lt(stem); choices = [fix_lt(c) for c in choices]
        code, topic, title = sec_of[n]
        cid, clabel = concept_of[n]
        ans = key[n]
        q = {
            'id': f'ise_q{n:03d}', 'term': 'T261', 'source': 'Final Exam Practice Questions (Topics 6–9)',
            'examOrder': n, 'number': f'Q{n}', 'type': 'mcq',
            'section': code, 'topicId': topic, 'topicTitle': f'Topic {topic} – {TOPICS[topic]}', 'sectionTitle': title,
            'topic': clabel, 'conceptIds': [cid],
            'question': stem, 'choices': choices, 'correct_answer': ans,
            'solution': f'<p class="m2-key-ans"><strong>Official Key:</strong> {choices["ABCDE".index(ans)]}</p>',
            'explanation': render_explanation(n, choices),
            'answerText': f'({ans.lower()}) ' + plain(choices['ABCDE'.index(ans)]),
            'page': d['page'],
        }
        if n in ctx_of:
            k = ctx_of[n]; title_c, html_c, _ = CONTEXTS[k]
            q['qGroup'] = k; q['qGroupTitle'] = title_c; q['context'] = fix_lt(html_c)
        if n in RF_QS:
            q['context'] = q['context'] + RF_INTRO
            q['qGroup'] = 'RF'; q['qGroupTitle'] = 'Questions 76–77: random forest and AdaBoost for DF_C'
        out.append(q)
    sec_meta = [{'sec': c, 'ch': f'T{t}', 'title': f'{c[1:]} {ti}'} for c, t, ti, _ in SECTIONS]
    bank = {'version': 'ise291_final_practice_v4', 'title': 'ISE 291 Final Exam Practice Questions (Topics 6–9)',
            'source': 'originals/ISE291_Final_Practice_Questions.pdf', 'terms': ['T261'],
            'topics': {str(k): v for k, v in TOPICS.items()}, 'sections': sec_meta,
            'concepts': [{'id': f'{c}-c{i + 1}', 'sec': c, 'label': lab, 'count': len(nums)} for c, _, _, cs in SECTIONS for i, (lab, nums) in enumerate(cs)],
            'count': len(out), 'all_questions': out}
    with open('bank.js', 'w') as f:
        f.write('/* generated by tools/build_bank.py from originals/ISE291_Final_Practice_Questions.pdf; do not edit by hand */\n')
        f.write('window.ISE_BANK = ' + json.dumps(bank, ensure_ascii=False) + ';\n')
    print('wrote bank.js:', len(out), 'questions')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
