# Tutorial-style walkthroughs for the ISE 291 final practice booklet (Q1-Q120).
# Each entry: idea (the concept), steps (worked reasoning), wrong (why each other choice fails,
# keyed by the booklet letter; rendered with the choice text so it survives choice scrambling), tip.
# Never refer to choices by letter inside the text: the site can scramble choice order.
E = {}

# ---------------------------------------------------------------- Topic 6.1 types of analytics
E[1] = dict(
    idea=r'''The course lists the kinds of analysis as a ladder of questions: <strong>descriptive</strong> (what happened?), <strong>diagnostic</strong> (why did it happen?), <strong>predictive</strong> (what will happen?), <strong>prescriptive</strong> (what should we do?), plus <strong>mechanistic</strong> (how exactly does a change in one variable change another?).''',
    steps=[
        r'''Look at what the report actually produces: an <em>average</em> waiting time and a <em>histogram</em> of ages.''',
        r'''Both are summaries of data that already happened last year. Nothing is explained, forecast or recommended.''',
        r'''Summarizing past data with statistics (mean, counts) and charts (histograms) is exactly <strong>descriptive analysis</strong>.''',
    ],
    wrong={'A': r'''Prescriptive analytics recommends an action (e.g. "add two nurses on Mondays"). The report recommends nothing.''',
           'B': r'''Mechanistic analysis models how one variable changes another (typically with regression). No relationship is modelled here.''',
           'C': r'''Diagnostic analytics asks <em>why</em> something happened (a causal question). The report only describes.''',
           'E': r'''Predictive analytics forecasts future or unknown values. The report only covers last year.'''},
    tip=r'''Turn each option into its question: "what happened / why / what will happen / what should we do / how does X change Y". Pick the one the scenario is answering.''')

E[2] = dict(
    idea=r'''<strong>Diagnostic analytics</strong> answers "<em>why</em> did it happen?" It looks for the causes behind an observed result.''',
    steps=[
        r'''The drop in sales is already known (describing it would be descriptive).''',
        r'''The company now studies its data <em>to find why</em> the drop happened, and the question even says "a causal analysis".''',
        r'''Searching for the cause of an observed event is <strong>diagnostic analytics</strong>.''',
    ],
    wrong={'B': r'''Mechanistic analysis quantifies how a change in one variable produces a change in another (a regression-type model), not why one specific event happened.''',
           'C': r'''Prescriptive analytics would recommend what to do about the drop, not explain it.''',
           'D': r'''Predictive analytics would forecast future sales.''',
           'E': r'''Descriptive analysis would only report the drop (e.g. a chart of monthly sales).'''},
    tip=r'''Keywords: "why", "cause", "root cause", "reason for" → diagnostic.''')

E[3] = dict(
    idea=r'''<strong>Mechanistic analysis</strong> studies the exact mechanism linking variables: how a change in one variable leads to a change in another. In this course it is typically done with regression.''',
    steps=[
        r'''The question describes studying "how a change in one variable leads to changes in another variable".''',
        r'''It adds "typically by using regression". A regression slope literally says how much $y$ changes per unit change in $x$.''',
        r'''That is the definition of <strong>mechanistic analysis</strong>.''',
    ],
    wrong={'A': r'''Prescriptive analytics chooses the best action; it is not about modelling the change itself.''',
           'B': r'''Predictive analytics focuses on forecasting an outcome, not on explaining the mechanism between variables.''',
           'D': r'''Descriptive analysis only summarizes data.''',
           'E': r'''Exploratory analysis looks for patterns with plots and summaries; it does not model a mechanism.'''},
    tip=r'''"How does X change Y" or "the effect of a one-unit change" → mechanistic.''')

E[4] = dict(
    idea=r'''<strong>Prescriptive analytics</strong> answers "what <em>should</em> we do?" It picks the best decision or action, often after a prediction has been made.''',
    steps=[
        r'''Prediction is already done: the university knows which students are at risk.''',
        r'''The new question is choosing the <em>best intervention</em> (tutoring, workload change or advising) for each student.''',
        r'''Choosing an optimal action is <strong>prescriptive analytics</strong>.''',
    ],
    wrong={'A': r'''Diagnostic analytics would ask why students are failing.''',
           'B': r'''Predictive analytics was the earlier step (who is at risk); the question is what to do next.''',
           'C': r'''Descriptive analysis would just summarize grades.''',
           'D': r'''Exploratory analysis searches for patterns; it does not choose actions.'''},
    tip=r'''If the scenario says "best action", "recommend", "decide", "optimize" → prescriptive.''')

# ---------------------------------------------------------------- 6.2 correlation
E[5] = dict(
    idea=r'''The Pearson correlation $r$ lies between $-1$ and $+1$. Its <strong>sign</strong> gives the direction and its <strong>magnitude</strong> $|r|$ gives the strength of the <em>linear</em> relationship.''',
    steps=[
        r'''Sign: $r = -0.92$ is negative, so as TV hours go up, exam scores tend to go down.''',
        r'''Strength: $|r| = 0.92$ is very close to 1, so the linear relationship is <strong>strong</strong>.''',
        r'''Together: a strong negative linear relationship. Students who watch more TV tend to score lower.''',
    ],
    wrong={'A': r'''$|r|$ is close to 1, so it is strong, but the sign is negative, not positive.''',
           'C': r'''A negative $r$ still means a relationship. "No linear relationship" would be $r \approx 0$.''',
           'D': r'''Being below zero only tells the direction. Strength comes from $|r| = 0.92$, which is strong, not weak.''',
           'E': r'''The share of variation explained is $r^2 = 0.92^2 \approx 0.85$ (85%), not 92%. Correlation alone is not that percentage.'''},
    tip=r'''Read sign and size separately: sign = direction, size = strength. $r^2$ (not $r$) is the share of variance explained.''')

E[6] = dict(
    idea=r'''The strongest <em>linear</em> relationship is the pair with the largest <strong>absolute</strong> correlation $|r|$, whatever its sign. The diagonal (always 1.00) is each column with itself and is ignored.''',
    steps=[
        r'''List the off-diagonal values (each pair appears twice, symmetric): study–sleep $-0.30$, study–screen $-0.55$, study–score $0.71$, sleep–screen $0.10$, sleep–score $0.25$, screen–score $-0.84$.''',
        r'''Take absolute values: 0.30, 0.55, 0.71, 0.10, 0.25, <strong>0.84</strong>.''',
        r'''The largest is $|-0.84| = 0.84$ for <strong>screen_time and score</strong>: a strong negative relationship.''',
    ],
    wrong={'A': r'''$|0.25|$ is weak.''',
           'B': r'''$|-0.55|$ is moderate and smaller than 0.84.''',
           'C': r'''0.71 is the largest <em>positive</em> value, but strength uses $|r|$, and 0.84 &gt; 0.71.''',
           'E': r'''$|0.10|$ is almost no linear relationship.'''},
    tip=r'''Classic trap: picking the largest positive number. Always compare $|r|$.''')

E[7] = dict(
    idea=r'''Pearson $r = \pm 1$ exactly when one column is an exact straight-line function of the other. $r$ measures how well a line fits, <em>not</em> the slope.''',
    steps=[
        r'''Check Y against X: $Y = 2X + 1$ (3, 5, 7, 9, 11). It is a perfect increasing line, so $r_{XY} = +1$.''',
        r'''Check Z against X: $Z = 12 - 2X$ (10, 8, 6, 4, 2). It is a perfect decreasing line, so $r_{XZ} = -1$.''',
        r'''<code>df.corr()</code> returns a 3×3 matrix (one row and column per variable) with 1s on the diagonal.''',
        r'''So <code>corr.loc['X','Z']</code> is <strong>−1.0</strong>.''',
    ],
    wrong={'A': r'''$r$ can never exceed 1. "Twice as fast" is the slope (2), which correlation does not measure; $r_{XY} = 1$.''',
           'C': r'''The diagonal is each variable with itself: always 1, never 0.''',
           'D': r'''The correlation matrix has one row per <em>column</em> (3 rows), not one per record.''',
           'E': r'''Moving in perfectly opposite directions gives $r = -1$, not 0. Zero means no linear relationship.'''},
    tip=r'''Slope ≠ correlation. A steep line and a flat (but non-zero slope) line both give $|r| = 1$ if the points lie exactly on them.''')

E[8] = dict(
    idea=r'''By definition the Pearson correlation is bounded: $-1 \le r \le +1$.''',
    steps=[
        r'''$r$ is the covariance divided by the product of the standard deviations. That ratio can never exceed 1 in absolute value (Cauchy–Schwarz).''',
        r'''A reported $r = 1.35$ is therefore impossible.''',
        r'''The only correct conclusion: <strong>there is an error in the calculation</strong>.''',
    ],
    wrong={'A': r'''No percentage can be derived from an impossible $r$. Also, explained variation would be $r^2$.''',
           'B': r'''Nothing is "stronger than perfect": $|r| = 1$ is the maximum.''',
           'D': r'''It would be tempting to read it as very strong positive, but the value is invalid, so no conclusion can be drawn.''',
           'E': r'''$r$ outside [−1, 1] is not "weak"; it is a calculation error.'''},
    tip=r'''Any correlation outside [−1, 1] is always a calculation error. Some MCQs hide this behind attractive interpretations.''')

# ---------------------------------------------------------------- 6.3 PCA
E[9] = dict(
    idea=r'''<strong>PCA</strong> finds new axes (principal components) that are linear combinations of the original columns. It projects the data orthogonally onto a lower-dimensional space chosen so that the projected data keep the <strong>maximum variance</strong>.''',
    steps=[
        r'''PCA builds new directions; it does not select or delete original columns.''',
        r'''PC1 is the direction along which the projected data spread out the most (maximum variance). PC2 is the next best direction, orthogonal to PC1, and so on.''',
        r'''Keeping the first few PCs gives a lower-dimensional representation that loses as little variance (information) as possible.''',
        r'''So PCA is an orthogonal projection onto a lower-dimensional linear space that <strong>maximizes</strong> the variance of the projected data.''',
    ],
    wrong={'A': r'''That is feature selection. PCA creates new combined variables instead of keeping some original columns.''',
           'B': r'''Grouping similar records is clustering (Topic 9), not PCA.''',
           'C': r'''It is the opposite: PCA <em>maximizes</em> the projected variance. Minimizing it would throw away the information.''',
           'D': r'''PCA is unsupervised: it never looks at an output column.'''},
    tip=r'''Remember three words: <em>orthogonal, lower-dimensional, maximum variance</em>.''')

E[10] = dict(
    idea=r'''Principal components are ordered by the variance they capture: PC1 the most, PC2 the next most, and so on. Each PC is orthogonal (perpendicular) to the previous ones.''',
    steps=[
        r'''PC1 is chosen to capture the largest possible variance.''',
        r'''PC2 must be orthogonal to PC1, and among such directions it captures the most remaining variance.''',
        r'''So "the second PC captures the next largest variance in a direction orthogonal to the first PC" is <strong>true</strong>.''',
    ],
    wrong={'B': r'''The order is decreasing: the last PC captures the <em>smallest</em> share.''',
           'C': r'''Two PCs capture 100% only in special cases (e.g. data that really are 2-D). In general you need all the PCs for 100%.''',
           'D': r'''PCs are linear combinations of the original columns, not original columns themselves.''',
           'E': r'''PCA ignores any output column (unsupervised). PCs are ranked by explained variance.'''},
    tip=r'''Ordered by variance, mutually orthogonal, combinations of columns: these three facts answer most PCA definition questions.''')

E[11] = dict(
    idea=r'''The number of principal components is at most $\min(n_{\text{records}},\ n_{\text{columns}})$. This is also what scikit-learn's <code>PCA</code> allows.''',
    steps=[
        r'''Here $n_{\text{records}} = 10$ and $n_{\text{columns}} = 15$.''',
        r'''$\min(10, 15) = 10$.''',
        r'''Intuition: 10 points always fit in a space of at most 9–10 dimensions, so more than 10 directions cannot carry any additional variance.''',
        r'''Maximum number of PCs = <strong>10</strong>.''',
    ],
    wrong={'A': r'''25 = 10 + 15. Adding the two sizes has no meaning here.''',
           'B': r'''150 = 10 × 15 is the number of cells in the table, not the number of components.''',
           'C': r'''5 has no basis in the rule.''',
           'D': r'''15 would be right if there were at least 15 records. With only 10 records, the smaller number wins.'''},
    tip=r'''Max PCs = min(rows, columns). With "wide" data (more columns than rows), the rows decide.''')

E[12] = dict(
    idea=r'''<code>fit_transform</code> returns the <strong>scores</strong>: one row per record and one column per kept component. Shape = (n_records, n_components).''',
    steps=[
        r'''df has 392 rows (records) and 7 input columns.''',
        r'''<code>PCA(n_components=2)</code> keeps 2 components.''',
        r'''<code>fit_transform(df)</code> projects each of the 392 records onto the 2 PCs, giving 2 numbers per record.''',
        r'''So <code>pcc.shape</code> = <strong>(392, 2)</strong>.''',
    ],
    wrong={'B': r'''(2, 7) is the shape of <code>pca.components_</code> (the coefficient vectors), not of the transformed data.''',
           'C': r'''(392, 7) is the original data; the transform reduced it to 2 columns.''',
           'D': r'''(7, 2) would be the transpose of the components matrix.''',
           'E': r'''(2, 392) is transposed: scikit-learn keeps records as rows.'''},
    tip=r'''Rows never change in a transform: records stay records. Only the number of columns becomes n_components. <code>components_</code> is (n_components, n_original_columns).''')

E[13] = dict(
    idea=r'''After fitting, scikit-learn's PCA stores <code>explained_variance_ratio_</code>: the fraction of total variance captured by each component.''',
    steps=[
        r'''With <code>n_components=3</code>, <code>pca.explained_variance_ratio_</code> is an array of 3 fractions, e.g. <code>[0.71, 0.18, 0.06]</code>.''',
        r'''Their sum is the total share of variance kept by the 3 PCs.''',
        r'''So the attribute asked for is <strong><code>pca.explained_variance_ratio_</code></strong>.''',
    ],
    wrong={'A': r'''<code>labels_</code> belongs to clustering models (KMeans, AgglomerativeClustering).''',
           'C': r'''<code>coef_</code> belongs to regression/linear models.''',
           'D': r'''<code>components_</code> holds the coefficient vectors (directions) of the PCs, not variance fractions.''',
           'E': r'''<code>n_components</code> is just the setting you passed (3).'''},
    tip=r'''Trailing underscore = learned from the data during <code>fit</code>. "ratio" = fraction of variance.''')

E[14] = dict(
    idea=r'''<code>pca.components_</code> has shape (n_components, n_input_columns). Row $k$ holds the <strong>coefficients (loadings)</strong> of the input columns that define PC $k+1$.''',
    steps=[
        r'''Each PC is a linear combination such as $PC_1 = a_1 x_1 + a_2 x_2 + \dots$.''',
        r'''<code>pca.components_[0]</code> is the first row, i.e. the vector $(a_1, a_2, \dots)$ for PC1.''',
        r'''So it contains <strong>the coefficients of the input columns in the linear combination that defines the first PC</strong>.''',
    ],
    wrong={'A': r'''The PC values of a record come from <code>transform</code>/<code>fit_transform</code>, not from <code>components_</code>.''',
           'B': r'''Column means are stored in <code>pca.mean_</code>.''',
           'D': r'''PC1 values for every record would be <code>pcc[:, 0]</code> after <code>fit_transform</code>.''',
           'E': r'''That is <code>pca.explained_variance_ratio_[0]</code>.'''},
    tip=r'''<code>components_</code> = recipes (weights per original column); <code>fit_transform</code> = scores (values per record).''')

E[15] = dict(
    idea=r'''PCA maximizes variance, and variance depends on <strong>units/scale</strong>. A column with huge numbers (weight in pounds) has a huge variance and will dominate PC1 unless the columns are standardized first.''',
    steps=[
        r'''Weight ranges about 1600–5100, so its variance is in the millions. Other columns (cylinders, mpg …) have tiny variances by comparison.''',
        r'''PC1 follows the direction of largest variance, which is basically the weight axis. That is why weight's coefficient is 0.9926 and PC1 "explains" 99.75%.''',
        r'''This is an artefact of scale, not proof that the data are one-dimensional or that weight is most important.''',
        r'''Fix: standardize (e.g. <code>StandardScaler</code>, z-scores) before PCA so each column has variance 1 and contributes fairly.''',
    ],
    wrong={'A': r'''Weight is the <em>main</em> contributor to PC1 (0.9926), not a non-contributor.''',
           'B': r'''The 99.75% comes from scale. After standardizing, the variance would spread over several PCs.''',
           'C': r'''The coefficients are very unequal (0.99 vs &lt; 0.12).''',
           'E': r'''PCA never looks at fuel economy, so it cannot say anything about predicting it.'''},
    tip=r'''If one PC explains ~99% and its loading is almost entirely one large-unit column, suspect missing standardization.''')

E[16] = dict(
    idea=r'''A pattern in a PCA plot is only an independent finding if the colouring variable was <strong>not</strong> used to build the PCs.''',
    steps=[
        r'''cylinders was one of the input columns of PCA, so the PCs are partly made of cylinders.''',
        r'''Records with different cylinder counts therefore get different PC values by construction.''',
        r'''Seeing separated groups by cylinders is circular: the information was put in, then read back out.''',
        r'''So the conclusion is <strong>not valid</strong>.''',
    ],
    wrong={'B': r'''A PCA plot can be coloured by any column. The problem is only that this column was an input.''',
           'C': r'''How much variance PC1 captures has nothing to do with whether the finding is circular.''',
           'D': r'''PCA works on any numerical columns, including integer ones.''',
           'E': r'''Separation is only a discovery if the colouring variable was left out of the PCA input.'''},
    tip=r'''Same reason as Q17: keep the variable you want to "discover" or explain out of the PCA input.''')

E[17] = dict(
    idea=r'''The output (target) column must not be used as an input when building PCs. Otherwise any later relationship between the PCs and the output is contaminated (circular).''',
    steps=[
        r'''<code>select_dtypes(include='number').columns</code> lists all numerical column <em>names</em>, including economy.''',
        r'''<code>num_columns.drop(['economy'])</code> removes the <em>name</em> economy from that list of columns (an Index), not any rows.''',
        r'''We want to explain economy later with the PCs, so economy must not be part of them.''',
        r'''Hence: <strong>economy is the output column and output columns must not be used to build the PCs</strong>.''',
    ],
    wrong={'A': r'''<code>drop</code> on a column Index removes a label from the list; no rows are touched.''',
           'B': r'''Nothing indicates missing values. Also dropping a column would not be the usual fix.''',
           'C': r'''economy is numerical: it was selected by <code>select_dtypes(include='number')</code>.''',
           'E': r'''PCA has no seven-column limit.'''},
    tip=r'''PCA, scaling, feature engineering: always on inputs only. Never let the target leak in.''')

# ---------------------------------------------------------------- 6.4 crosstab & pivot tables
E[18] = dict(
    idea=r'''<code>pd.crosstab(a, b)</code> counts how many records fall in each combination of the categories of a and b (a contingency table).''',
    steps=[
        r'''We need counts for every (job, education) combination.''',
        r'''<code>pd.crosstab(df['job'], df['education'])</code> makes job the rows and education the columns, and each cell is a count.''',
        r'''That is exactly the requested table.''',
    ],
    wrong={'A': r'''<code>describe</code> gives per-column summaries (count, unique, top …), not combinations.''',
           'C': r'''This pivot table averages <em>balance</em> per cell (the default aggfunc is mean), not counts of customers.''',
           'D': r'''<code>value_counts()</code> counts job alone, ignoring education.''',
           'E': r'''<code>corr()</code> needs numerical columns and measures linear association, not counts.'''},
    tip=r'''Counts of two categoricals → <code>crosstab</code>. A numeric value aggregated by categories → <code>pivot_table</code>.''')

E[19] = dict(
    idea=r'''Each cell of <code>pd.crosstab(job, education)</code> is the number of rows that have that job <em>and</em> that education.''',
    steps=[
        r'''Find the technician rows: 2, 4, 6, 9.''',
        r'''Their education: row 2 tertiary, row 4 <strong>secondary</strong>, row 6 <strong>secondary</strong>, row 9 tertiary.''',
        r'''Technician &amp; secondary → rows 4 and 6 → count = <strong>2</strong>.''',
    ],
    wrong={'A': r'''2000 = 900 + 1100 is the <em>sum of balances</em> of those rows. crosstab counts, it does not sum.''',
           'B': r'''4 is the number of technicians in total (secondary + tertiary).''',
           'C': r'''Only one technician-secondary row subscribed (row 6). That is Q21, not a count of rows.''',
           'D': r'''There are technician-secondary rows, so the count is not 0.'''},
    tip=r'''For table questions: filter the rows on paper first (circle them), then apply the operation.''')

E[20] = dict(
    idea=r'''<code>pivot_table(values='balance', index='job', columns='subscribed', aggfunc='sum')</code> puts in each cell the <strong>sum</strong> of balance for the rows with that job and that subscribed value.''',
    steps=[
        r'''Find the admin rows: 0, 3, 7.''',
        r'''Their subscribed values: all three are "no".''',
        r'''Sum their balances: $1200 + 1800 + 600 = 3600$.''',
        r'''pivot_table returns floats, so it prints <strong>3600.0</strong>.''',
    ],
    wrong={'A': r'''NaN appears only when a combination has no rows. There are three admin/no rows.''',
           'B': r'''1200.0 is only the first admin row.''',
           'D': r'''3.0 is the count of rows (that would be aggfunc='count').''',
           'E': r'''1800.0 is the largest single balance (aggfunc='max'), or a single row.'''},
    tip=r'''Read <code>aggfunc</code> carefully: sum, mean (the default!), count and max give different answers.''')

E[21] = dict(
    idea=r'''Summing a 0/1 column counts the 1s. So this pivot table counts the <strong>subscribers</strong> in each (job, education) cell.''',
    steps=[
        r'''<code>subscribed_num</code> is 1 for "yes" and 0 for "no".''',
        r'''Technician &amp; secondary rows: 4 (no → 0) and 6 (yes → 1).''',
        r'''Sum $= 0 + 1 = 1$, so it prints <strong>1</strong> (pivot_table may print 1 or 1.0; the value is one subscriber).''',
    ],
    wrong={'A': r'''4 is the number of technicians.''',
           'C': r'''2 is the number of technician-secondary <em>rows</em> (crosstab count), not subscribers.''',
           'D': r'''0.5 would be the mean (aggfunc='mean'): the subscription <em>rate</em>.''',
           'E': r'''One of the two rows did subscribe.'''},
    tip=r'''Sum of a 0/1 column = count of 1s; mean of a 0/1 column = proportion of 1s.''')

# ---------------------------------------------------------------- 6.5 visualization
E[22] = dict(
    idea=r'''<code>sns.countplot</code> draws bars of <strong>counts</strong>. Passing <code>y=</code> makes the bars horizontal; <code>hue=</code> splits each category into one bar per hue value.''',
    steps=[
        r'''<code>y='job'</code> puts the job categories on the vertical axis, so bars grow horizontally.''',
        r'''<code>hue='subscribed'</code> splits each job into two coloured bars: subscribed = no and = yes.''',
        r'''Bar length = number of customers (countplot counts rows).''',
        r'''Result: horizontal bars, two per job, giving the number of customers with subscribed = no and yes.''',
    ],
    wrong={'A': r'''countplot never makes a scatter plot.''',
           'B': r'''Bars are horizontal (y=job) and show counts, not proportions.''',
           'D': r'''countplot has no numeric y variable; it cannot show average balance (that would be barplot).''',
           'E': r'''Separate subplots need catplot with <code>col=</code> or <code>row=</code>; hue only splits colours within one plot.'''},
    tip=r'''x= → vertical bars, y= → horizontal bars, hue= → colour split in the same axes, col=/row= → separate subplots.''')

E[23] = dict(
    idea=r'''In <code>sns.catplot</code>: <code>col=</code> creates one subplot per category (in one row unless col_wrap is set), <code>x=</code> sets the categories on each x-axis and <code>hue=</code> splits each x category into coloured bars.''',
    steps=[
        r'''<code>col='C2'</code>: C2 has 5 unique values, so there are <strong>5 subplots</strong>, arranged in 1 row × 5 columns.''',
        r'''Inside each subplot: <code>x='C1'</code> gives 3 categories, and <code>hue='C3'</code> gives 2 bars per category, so at most $3 \times 2 = 6$ bars.''',
        r'''<code>kind='count'</code> means the y-axis shows counts.''',
        r'''The statement "15 subplots" is the false one (15 = 3 × 5 mixes x and col).''',
    ],
    wrong={'B': r'''True: 3 C1 categories × 2 C3 colours = up to 6 bars per subplot.''',
           'C': r'''True: kind='count' plots counts on the y-axis.''',
           'D': r'''True: col without col_wrap places all 5 subplots in one row.''',
           'E': r'''True: x='C1', so each x-axis shows the C1 categories.'''},
    tip=r'''Count subplots from col (and row) only. x and hue never create new subplots.''')

E[24] = dict(
    idea=r'''<code>sns.boxplot(x=cat, y=num, hue=cat2)</code> draws one box plot of the numeric variable for each x category, split further into one box per hue value.''',
    steps=[
        r'''x='job': one group of boxes per job category.''',
        r'''y='balance': each box summarizes the distribution of balance (median, quartiles, whiskers, outliers).''',
        r'''hue='subscribed': each job gets <strong>two</strong> boxes side by side, one for "no" and one for "yes".''',
    ],
    wrong={'A': r'''Bars of counts would be a countplot.''',
           'B': r'''Without hue you would get one box per job. hue doubles it.''',
           'C': r'''Separate subplots need catplot with col=/row=.''',
           'D': r'''job is on the x-axis, so it is not ignored.'''},
    tip=r'''Same grammar for every seaborn categorical plot: x/y choose the axes, hue splits by colour in the same plot.''')

E[25] = dict(
    idea=r'''<code>sns.pairplot</code> with $k$ variables draws a $k \times k$ grid: scatter plots off the diagonal and each variable's distribution on the diagonal.''',
    steps=[
        r'''vars has 3 variables: age, balance, duration.''',
        r'''The grid is $3 \times 3 = 9$ panels: 6 scatter plots (each pair twice, mirrored) and 3 diagonal distribution plots.''',
        r'''hue only changes colours; it does not add panels. Answer: <strong>9</strong>.''',
    ],
    wrong={'A': r'''2 is the number of hue values; colours do not create panels.''',
           'B': r'''$27 = 3^3$ has no meaning here.''',
           'C': r'''6 counts only the off-diagonal scatter plots and forgets the 3 diagonal panels.''',
           'E': r'''3 counts only the diagonal (or the unique pairs).'''},
    tip=r'''pairplot panels = (number of vars)². Unique pairs = $k(k-1)/2$, but the grid shows each pair twice.''')

E[26] = dict(
    idea=r'''The shape of one numerical variable (centre, spread, skew, modes) is best shown with a <strong>histogram</strong> (or box/violin/KDE plots).''',
    steps=[
        r'''One variable, numerical → we need its distribution.''',
        r'''A histogram bins the values and shows how many fall in each bin, which is exactly the distribution.''',
    ],
    wrong={'A': r'''A scatter plot needs two numerical variables.''',
           'C': r'''A heatmap shows a matrix (e.g. a correlation matrix or crosstab).''',
           'D': r'''A line plot shows a variable over an ordered index such as time.''',
           'E': r'''A pie chart shows proportions of categories, not a numerical distribution.'''},
    tip=r'''1 numeric → histogram/box; 2 numeric → scatter; 1 categorical → count/bar; numeric by category → box/violin.''')

E[27] = dict(
    idea=r'''To see whether two numerical variables are linearly related, plot one against the other: a <strong>scatter plot</strong> of output (y-axis) vs input (x-axis).''',
    steps=[
        r'''Linear regression assumes the output changes roughly linearly with the input.''',
        r'''A scatter plot shows every (x, y) pair, so a straight-line trend (or a curve or no pattern) is visible at once.''',
    ],
    wrong={'B': r'''A pie chart shows category proportions of one variable.''',
           'C': r'''A count plot counts categories of one variable.''',
           'D': r'''Separate histograms show each distribution but not how the two variables move together.''',
           'E': r'''A bar chart of one variable says nothing about the relationship.'''},
    tip=r'''Relationship questions always need both variables in the same plot.''')

E[28] = dict(
    idea=r'''A violin plot shows the full distribution: the white dot/line is the <strong>median</strong>, the thick bar is the interquartile range and the <strong>height</strong> of the violin is the spread of values.''',
    steps=[
        r'''"no" violin: median about 36, values roughly 27–44, so it is short and wide (concentrated).''',
        r'''"yes" violin: median about 46, values roughly 17–82, so it is tall (much more spread out).''',
        r'''So subscribed customers have a <strong>higher median age</strong> and their ages are <strong>more spread out</strong>.''',
    ],
    wrong={'A': r'''It is the reverse: the "no" ages are tightly packed, the "yes" ages vary much more.''',
           'B': r'''The "no" median (~36) is lower than the "yes" median (~46).''',
           'C': r'''The medians clearly differ.''',
           'E': r'''A plot shows association, never causation.'''},
    tip=r'''For violin/box plots: compare the centre line (median) and the vertical extent (spread). Width only shows where values are dense.''')

E[29] = dict(
    idea=r'''<code>sns.relplot</code> is the figure-level function for <strong>relationships</strong> between numerical variables, and it supports <code>col=</code> for one subplot per category.''',
    steps=[
        r'''Both study_hours and exam_score are numerical → a scatter plot of their relationship.''',
        r'''"A separate subplot for each course" → needs <code>col='course'</code>.''',
        r'''<code>sns.relplot(x='study_hours', y='exam_score', col='course', kind='scatter', data=df)</code> does both.''',
    ],
    wrong={'A': r'''countplot counts categories; it cannot plot exam_score against study_hours.''',
           'B': r'''matplotlib has no <code>plt.scatterplot</code> and no <code>col=</code> argument.''',
           'C': r'''catplot is for categorical x, and hue colours courses in one plot instead of separate subplots.''',
           'D': r'''histplot shows the distribution of one variable, not the relationship.'''},
    tip=r'''Figure-level seaborn functions (relplot, catplot, displot) accept col=/row= for subplots. Axes-level ones (scatterplot, countplot …) do not.''')

# ---------------------------------------------------------------- 7.1 SISO regression
E[30] = dict(
    idea=r'''<strong>Correlation</strong> is one number: the strength and direction of a linear relationship. <strong>Regression</strong> fits an equation $\hat{y} = \beta_0 + \beta_1 x$ (or more inputs) that can <em>predict</em> the output.''',
    steps=[
        r'''Correlation: $r \in [-1, 1]$. It is symmetric in $x$ and $y$ and has no units and no equation.''',
        r'''Regression: estimates coefficients, so you can plug in a new $x$ and get a predicted $\hat{y}$.''',
        r'''So correlation gives strength and direction, while regression gives a predictive equation.''',
    ],
    wrong={'A': r'''It is the other way round: regression predicts, correlation measures strength.''',
           'B': r'''They give different information (a number vs an equation).''',
           'D': r'''Regression works for any $r$. It only needs a roughly linear trend; a perfect fit is not required.''',
           'E': r'''Correlation is between two variables. Regression (MISO) handles several inputs.'''},
    tip=r'''"Predict" → regression. "How strong / which direction" → correlation.''')

E[31] = dict(
    idea=r'''A correlation value alone cannot produce a prediction. You need the regression line, i.e. also the means and standard deviations (or the fitted coefficients).''',
    steps=[
        r'''$r = 0.94$ says the relationship is strong and positive.''',
        r'''A prediction needs $\beta_1 = r\,\dfrac{sd_y}{sd_x}$ and $\beta_0 = \bar{y} - \beta_1\bar{x}$, which require $\bar{x}, \bar{y}, sd_x, sd_y$, none of which are given.''',
        r'''So <strong>no</strong>: correlation gives strength and direction, not an equation to compute a score.''',
    ],
    wrong={'A': r'''The sign of $r$ has nothing to do with whether prediction is possible.''',
           'B': r'''Mean × $r$ is not a regression formula.''',
           'C': r'''$r \approx 1$ means points are close to <em>some</em> line, not that $y = x$.''',
           'D': r'''$0.94 \times 74$ treats $r$ as a slope. $r$ is unitless; the slope is $r \cdot sd_y/sd_x$.'''},
    tip=r'''$r$ is not a slope. The slope needs the ratio of standard deviations as well.''')

E[32] = dict(
    idea=r'''For simple (SISO) regression: slope $\beta_1 = r\,\dfrac{sd_y}{sd_x}$, then intercept $\beta_0 = \bar{y} - \beta_1\bar{x}$ (the line passes through the point of means).''',
    steps=[
        r'''Slope: $\beta_1 = 0.8 \times \dfrac{5}{2} = 0.8 \times 2.5 = 2$.''',
        r'''Intercept: $\beta_0 = 40 - 2 \times 5 = 40 - 10 = 30$.''',
        r'''Check: at $x = \bar{x} = 5$ the line gives $30 + 2(5) = 40 = \bar{y}$. ✓''',
        r'''Answer: $\beta_0 = 30$, $\beta_1 = 2$.''',
    ],
    wrong={'A': r'''Sign error: $\beta_0 = \bar{y} - \beta_1\bar{x} = 40 - 10 = +30$, not −30.''',
           'C': r'''Uses $\bar{y}$ as the intercept and $r$ as the slope. Neither formula is applied.''',
           'D': r'''Uses the inverted ratio $sd_x/sd_y$: $0.8 \times 2/5 = 0.32$, then $40 - 0.32 \times 5 = 38.4$.''',
           'E': r'''No consistent use of the formulas gives these values.'''},
    tip=r'''Always finish with the check $\hat{y}(\bar{x}) = \bar{y}$. It catches sign and ratio mistakes instantly.''')

E[33] = dict(
    idea=r'''In $\hat{y} = \beta_0 + \beta_1 x$ the slope $\beta_1$ is the change in predicted $y$ for a one-unit increase in $x$.''',
    steps=[
        r'''Compare $x$ and $x+1$: $\hat{y}(x+1) - \hat{y}(x) = [12 + 2.5(x+1)] - [12 + 2.5x] = 2.5$.''',
        r'''The intercept 12 cancels: it only sets the level when $x = 0$.''',
        r'''So the prediction increases by <strong>2.5</strong>.''',
    ],
    wrong={'B': r'''14.5 = 12 + 2.5 is the prediction at $x = 1$, not the change.''',
           'C': r'''12 is the intercept (the value at $x = 0$), not the effect of $x$.''',
           'D': r'''The change equals the slope, not 1.''',
           'E': r'''The slope alone answers it; nothing else is needed.'''},
    tip=r'''Slope = "per unit of x" effect. Intercept = value at x = 0.''')

E[34] = dict(
    idea=r'''<strong>Ordinary Least Squares</strong> chooses $\beta_0, \beta_1$ to <strong>minimize the sum of squared errors</strong> $\sum (y_i - \hat{y}_i)^2$.''',
    steps=[
        r'''"Least squares" literally means the smallest sum of squares.''',
        r'''Squaring makes positive and negative errors count equally and penalizes big errors more.''',
        r'''So the OLS line is the line for which the sum of squared errors is <strong>minimum</strong>.''',
    ],
    wrong={'A': r'''Maximizing error would give the worst line.''',
           'B': r'''Absolute errors belong to a different method (least absolute deviations), and they would be minimized, not maximized.''',
           'D': r'''OLS does not try to pass exactly through as many points as possible.''',
           'E': r'''For OLS the residuals are actually uncorrelated with the input.'''},
    tip=r'''The name gives it away: least (minimum) squares (squared errors).''')

E[35] = dict(
    idea=r'''<code>reg.coef_</code> holds the slope(s) and <code>reg.intercept_</code> the intercept, so $\hat{y} = \text{intercept} + \text{coef} \times x$.''',
    steps=[
        r'''Printed: <code>[2.5] 12.0</code>, so $\beta_1 = 2.5$ (coef_) and $\beta_0 = 12.0$ (intercept_).''',
        r'''Prediction at $x = 8$: $\hat{y} = 12 + 2.5 \times 8 = 12 + 20 = 32$.''',
    ],
    wrong={'A': r'''20 is only $2.5 \times 8$; the intercept is forgotten.''',
           'B': r'''12 is only the intercept.''',
           'C': r'''14.5 = 12 + 2.5 is the prediction at $x = 1$.''',
           'E': r'''108 = 12 × 8 + 12 swaps the roles of slope and intercept.'''},
    tip=r'''coef_ is printed first (an array), intercept_ second (a scalar). Don't swap them.''')

E[36] = dict(
    idea=r'''Least-squares slope $\beta_1 = \dfrac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sum(x_i-\bar{x})^2}$, intercept $\beta_0 = \bar{y} - \beta_1\bar{x}$. Build a small table of deviations.''',
    steps=[
        r'''Means: $\bar{x} = (1+2+3+4+5)/5 = 3$, $\bar{y} = (2+4+5+4+5)/5 = 20/5 = 4$.''',
        r'''Deviations $x_i - \bar{x}$: −2, −1, 0, 1, 2. Deviations $y_i - \bar{y}$: −2, 0, 1, 0, 1.''',
        r'''Products: $(-2)(-2) = 4$, $(-1)(0) = 0$, $0 \cdot 1 = 0$, $1 \cdot 0 = 0$, $2 \cdot 1 = 2$. Sum = <strong>6</strong>.''',
        r'''Squares of $x$ deviations: 4, 1, 0, 1, 4. Sum = <strong>10</strong>.''',
        r'''$\beta_1 = 6/10 = 0.6$, $\beta_0 = 4 - 0.6 \times 3 = 4 - 1.8 = 2.2$. Line: $\hat{y} = 2.2 + 0.6x$.''',
    ],
    wrong={'A': r'''The slope 0.77 does not follow from 6/10.''',
           'B': r'''4 is $\bar{y}$. The intercept must subtract $\beta_1\bar{x}$.''',
           'C': r'''Intercept and slope are swapped.''',
           'D': r'''Sign error on the intercept: $4 - 1.8 = +2.2$.'''},
    tip=r'''Deviation tables are fast and error-proof. Check: the line must pass through $(\bar{x}, \bar{y}) = (3, 4)$: $2.2 + 0.6(3) = 4$ ✓.''')

E[37] = dict(
    idea=r'''The error here is the <strong>mean squared error</strong>: predict each point with the model, subtract the true $y$, square, then average over $n$.''',
    steps=[
        r'''Model: $\hat{y} = 2 + 1.5x$. Predictions: $x=1 \to 3.5$, $x=2 \to 5$, $x=3 \to 6.5$, $x=4 \to 8$.''',
        r'''Errors $\hat{y} - y$: $3.5-4 = -0.5$, $5-5 = 0$, $6.5-6 = 0.5$, $8-9 = -1$.''',
        r'''Squares: 0.25, 0, 0.25, 1. Sum = 1.5.''',
        r'''Mean: $1.5 / 4 = 0.375$.''',
    ],
    wrong={'B': r'''1.5 is the <em>sum</em> of squared errors; you must divide by $n = 4$.''',
           'C': r'''0.5 is the mean of the absolute errors (2/4), not the squared ones.''',
           'D': r'''0.612 is $\sqrt{0.375}$ (the RMSE), not the error defined here.''',
           'E': r'''The line does not pass through all points, so the error cannot be 0.'''},
    tip=r'''Watch for the three look-alikes: SSE (sum), MSE (÷ n), RMSE (√MSE). Use exactly the formula given.''')

# ---------------------------------------------------------------- 7.2 gradient descent
E[38] = dict(
    idea=r'''One gradient-descent step: compute every residual with the <strong>old</strong> coefficients, form both gradients, then update both coefficients at once: new = old − λ × gradient.''',
    steps=[
        r'''With $\beta_0 = \beta_1 = 0$ every prediction is 0, so the residuals $(\hat{y}_i - y_i)$ are −2, −4, −6.''',
        r'''Gradient for $\beta_1$: $\frac{2}{n}\sum (\hat{y}_i - y_i)x_i = \frac{2}{3}[(-2)(1) + (-4)(2) + (-6)(3)] = \frac{2}{3}(-28) = -18.667$.''',
        r'''Gradient for $\beta_0$: $\frac{2}{3}\sum(\hat{y}_i - y_i) = \frac{2}{3}(-12) = -8$.''',
        r'''Update: $\beta_1 = 0 - 0.1(-18.667) = 1.867$ and $\beta_0 = 0 - 0.1(-8) = 0.8$.''',
        r'''Answer: $(\beta_0, \beta_1) = (0.8,\ 1.867)$. Both move toward the true line $y = 2x$.''',
    ],
    wrong={'A': r'''These are half the correct values (the factor 2 in $2/n$ was dropped).''',
           'B': r'''Sign error: subtracting a negative gradient <em>increases</em> the coefficients.''',
           'D': r'''No consistent use of the update formula gives these values.''',
           'E': r'''These are the gradient magnitudes before multiplying by $\lambda = 0.1$.'''},
    tip=r'''Negative residuals (predictions too low) → negative gradient → coefficients go <em>up</em>. Use this as a sign check.''')

E[39] = dict(
    idea=r'''The step size $\lambda$ controls how far each update moves. Too small: slow. <strong>Too large: the step jumps over the minimum</strong>, so the error bounces or even explodes.''',
    steps=[
        r'''The error surface of linear regression is a bowl (convex).''',
        r'''A huge step from one side of the bowl lands high on the other side, sometimes higher than before.''',
        r'''Repeating this makes the error oscillate or diverge instead of converging.''',
    ],
    wrong={'A': r'''Faster only up to a point; beyond it, convergence fails.''',
           'C': r'''That describes a too-<em>small</em> step size.''',
           'D': r'''Convexity guarantees a single minimum, not that every step size reaches it.''',
           'E': r'''The basic algorithm keeps $\lambda$ fixed; nothing adjusts it automatically.'''},
    tip=r'''Small λ: slow but safe. Large λ: overshoot, oscillate or diverge.''')

E[40] = dict(
    idea=r'''In the class algorithm, gradient descent repeats updates while the error keeps decreasing. It stops when a new error is <strong>no longer smaller</strong> than the old one.''',
    steps=[
        r'''Each iteration computes new coefficients and the new error.''',
        r'''If new error ≥ old error, the algorithm has reached (or overshot) the minimum, so further steps do not help.''',
        r'''So the loop stops when the new error is greater than or equal to the old error.''',
    ],
    wrong={'A': r'''$\beta_1$ need not be 0 at the optimum.''',
           'B': r'''The minimum error is usually above 0 (real data are noisy); waiting for exactly 0 could loop forever.''',
           'C': r'''A derivative changes sign around the minimum, but that is not the stopping rule used in class.''',
           'E': r'''The number of iterations is not tied to the number of records.'''},
    tip=r'''Memorize the class pseudocode: repeat … until error_new ≥ error_old.''')

E[41] = dict(
    idea=r'''<strong>Batch</strong> mode uses all records for each gradient. <strong>Stochastic (incremental)</strong> mode uses <strong>one record at a time</strong>. Mini-batch uses small groups.''',
    steps=[
        r'''For a very large data set, summing over all records for every step is expensive.''',
        r'''Stochastic (incremental) gradient descent updates the coefficients after each single data point.''',
    ],
    wrong={'A': r'''Leave-one-out is a cross-validation method, not a gradient mode.''',
           'B': r'''Batch mode uses all the data points for each update.''',
           'C': r'''Closed form solves the normal equations directly, with no iterations.''',
           'D': r'''Mini-batch uses a small subset (more than one point) per update.'''},
    tip=r'''Batch = all, mini-batch = some, stochastic = one.''')

# ---------------------------------------------------------------- 7.3 MISO
E[42] = dict(
    idea=r'''A MISO model with $p$ inputs and an intercept is $\hat{y} = \beta_0 + \beta_1x_1 + \dots + \beta_px_p$, so it has $p + 1$ parameters.''',
    steps=[
        r'''Four inputs give four slopes: $\beta_1, \beta_2, \beta_3, \beta_4$.''',
        r'''Plus the intercept $\beta_0$.''',
        r'''Total: $4 + 1 = 5$.''',
    ],
    wrong={'B': r'''One parameter would be an intercept-only model.''',
           'C': r'''Forgets the intercept.''',
           'D': r'''Counts one too many.''',
           'E': r'''Twice the number of inputs; there is no such rule.'''},
    tip=r'''Parameters = inputs + 1 (when there is an intercept).''')

E[43] = dict(
    idea=r'''In scikit-learn, <code>coef_</code> holds only the slopes, in input-column order, indexed from 0. The intercept lives separately in <code>intercept_</code>.''',
    steps=[
        r'''<code>coef_[0]</code> → $\beta_1$ (for $x_1$), <code>coef_[1]</code> → $\beta_2$ (for $x_2$), <code>coef_[2]</code> → $\beta_3$, <code>coef_[3]</code> → $\beta_4$.''',
        r'''So <code>reg.coef_[1]</code> is <strong>$\beta_2$</strong>, the coefficient of $x_2$.''',
    ],
    wrong={'A': r'''The intercept is <code>reg.intercept_</code>; it is not inside coef_.''',
           'B': r'''coef_ is a NumPy array and can be indexed.''',
           'D': r'''$\beta_3$ is <code>coef_[2]</code>.''',
           'E': r'''$\beta_1$ is <code>coef_[0]</code>; Python counts from 0.'''},
    tip=r'''Two off-by-one traps: Python's 0-indexing, and the intercept not being in coef_.''')

E[44] = dict(
    idea=r'''The closed-form OLS solution $\beta = (X^TX)^{-1}X^Ty$ estimates the intercept only if $X$ has a <strong>column of ones</strong> (the ones multiply $\beta_0$).''',
    steps=[
        r'''<code>np.ones(len(y))</code> is a vector of ones, one per record.''',
        r'''<code>np.c_[ones, Xo]</code> glues it as the first column in front of the input columns.''',
        r'''Then $X\beta = \beta_0 \cdot 1 + \beta_1x_1 + \dots$, so $\beta_0$ is included in the solution.''',
    ],
    wrong={'A': r'''Standardizing would subtract the mean and divide by the standard deviation; nothing like that happens.''',
           'C': r'''y is not appended; a column of ones is.''',
           'D': r'''This line only builds the design matrix. The β values come from the next line (the formula).''',
           'E': r'''A penalty term belongs to Ridge/Lasso and appears inside the formula, not as a column.'''},
    tip=r'''Column of ones ⇔ intercept. Forgetting it forces the fitted plane through the origin.''')

E[45] = dict(
    idea=r'''Correct closed-form OLS needs three things: the right split (output = first column), a <strong>column of ones</strong>, and the formula $\beta = (X^TX)^{-1}X^Ty$.''',
    steps=[
        r'''Output is the FIRST column → <code>y = df.iloc[:, 0]</code>. Inputs are the rest → <code>Xo = df.iloc[:, 1:]</code>.''',
        r'''Add the intercept column → <code>X = np.c_[np.ones(len(y)), Xo]</code>.''',
        r'''Normal equations → <code>beta = np.linalg.inv(X.T @ X) @ X.T @ y</code>.''',
        r'''Only one option has all three correct.''',
    ],
    wrong={'A': ('Option using iloc[:, :-1] and iloc[:, -1]', r'''Treats the LAST column as the output; the question says the output is the FIRST column.'''),
           'B': ('Option using inv(X @ X.T)', r'''$XX^T$ is an n×n matrix (records × records), not $X^TX$. The formula is wrong.'''),
           'C': ('Option using np.zeros', r'''A column of zeros makes $X^TX$ singular and cannot estimate an intercept; it must be ones.'''),
           'E': ('Option without np.c_', r'''No column of ones, so no intercept is estimated (and the coefficients would not start with the intercept).''')},
    tip=r'''Check each code option against the three items: split, ones column, $X^TX$ (transpose first).''')

# ---------------------------------------------------------------- 7.4 Ridge & Lasso
E[46] = dict(
    idea=r'''Ridge adds $\alpha\sum\beta_j^2$ to the squared error. Setting the derivative to zero gives $\beta^* = (X^TX + \alpha I')^{-1}X^Ty$, where $I'$ skips the intercept.''',
    steps=[
        r'''OLS: $\beta = (X^TX)^{-1}X^Ty$.''',
        r'''The squared penalty differentiates to $2\alpha\beta$, which adds $\alpha I'$ to $X^TX$.''',
        r'''So Ridge: $\beta^* = (X^TX + \alpha I')^{-1}X^Ty$ (note the <strong>plus</strong>). Adding $\alpha$ to the diagonal also makes the matrix invertible even with correlated inputs.''',
    ],
    wrong={'A': r'''That is plain OLS (no penalty).''',
           'B': r'''Reversed: Ridge has a closed form; Lasso does not (its |β| penalty is not differentiable at 0).''',
           'C': r'''The sign must be +. Subtracting would reward large coefficients.''',
           'D': r'''That adds the Lasso penalty value to a solution, which is meaningless.'''},
    tip=r'''Ridge = OLS with "+ α" on the diagonal of $X^TX$.''')

E[47] = dict(
    idea=r'''Penalties (Ridge, Lasso) fix specific problems: Ridge for correlated inputs, Lasso for irrelevant inputs. With neither problem, plain <strong>OLS</strong> is appropriate.''',
    steps=[
        r'''Inputs are uncorrelated → no multicollinearity → Ridge is not needed.''',
        r'''Every input is related to the output → nothing to remove → Lasso is not needed.''',
        r'''So use OLS; no penalty is needed.''',
    ],
    wrong={'A': r'''Ridge helps with correlated inputs, but here they are uncorrelated.''',
           'C': r'''Linear regression does not need correlated inputs. That is backwards.''',
           'D': r'''Lasso removes unrelated inputs, but here all inputs are related.''',
           'E': r'''K-means is clustering and does not fit a regression model.'''},
    tip=r'''Correlated inputs → Ridge. Useless inputs → Lasso. Neither → OLS.''')

E[48] = dict(
    idea=r'''Larger $\alpha$ means a bigger penalty on $\sum\beta_j^2$, so Ridge <strong>shrinks</strong> the coefficients toward zero (but typically not exactly to zero).''',
    steps=[
        r'''The objective is error + $\alpha\sum\beta_j^2$.''',
        r'''As $\alpha$ grows, large coefficients cost more, so the optimum moves to smaller ones.''',
        r'''As $\alpha \to \infty$, the coefficients approach 0 (the intercept is not penalized).''',
    ],
    wrong={'A': r'''They change with $\alpha$; $\alpha = 0$ is OLS.''',
           'B': r'''Ridge rarely gives exact zeros, and there is no threshold at $\alpha = 1$.''',
           'C': r'''A bigger penalty never makes them larger overall.''',
           'E': r'''Sign changes are not the typical effect; shrinkage is.'''},
    tip=r'''Ridge: shrink, not select. Lasso: shrink and can set to exactly 0.''')

E[49] = dict(
    idea=r'''<strong>Lasso</strong> penalizes $\sum|\beta_j|$ (L1), which can push coefficients to <strong>exactly 0</strong> (feature selection). <strong>Ridge</strong> penalizes $\sum\beta_j^2$ (L2), which shrinks but usually keeps them non-zero.''',
    steps=[
        r'''The L1 penalty has a corner at 0, so the optimum often lands exactly on 0 for weak features.''',
        r'''The L2 penalty is smooth, so coefficients get small but rarely exactly 0.''',
        r'''So Lasso can zero coefficients; Ridge shrinks them.''',
    ],
    wrong={'A': r'''Absolute values are the Lasso penalty. Ridge uses squares.''',
           'B': r'''Roles swapped.''',
           'D': r'''Increasing $\alpha$ shrinks coefficients.''',
           'E': r'''Only Ridge has a closed form.'''},
    tip=r'''L1 = Lasso = "L for Lose features". L2 = Ridge = squares.''')

E[50] = dict(
    idea=r'''<strong>Ridge</strong> regression shrinks coefficients and is the standard tool for <strong>correlated input columns</strong> (multicollinearity).''',
    steps=[
        r'''With correlated inputs, $X^TX$ is nearly singular and OLS coefficients become huge and unstable.''',
        r'''Ridge adds $\alpha I'$, which stabilizes the inverse and shrinks the coefficients.''',
    ],
    wrong={'B': r'''SISO means one input, so there are no correlated inputs at all.''',
           'C': r'''Stochastic is a gradient-descent mode, not a type of regression.''',
           'D': r'''Lasso also shrinks, but with correlated inputs it tends to keep one and drop the others arbitrarily. The course associates correlated inputs with Ridge.''',
           'E': r'''OLS does not shrink and suffers with correlated inputs.'''},
    tip=r'''"Correlated inputs" in a question almost always points to Ridge.''')

E[51] = dict(
    idea=r'''Many coefficients that are <strong>exactly 0.0</strong> are the fingerprint of <strong>Lasso</strong>. Ridge only shrinks; OLS does not shrink at all.''',
    steps=[
        r'''Seven of the eight coefficients are exactly 0. That is feature selection.''',
        r'''Only Lasso (L1 penalty) produces exact zeros.''',
        r'''With standardized inputs, $\alpha = 0.5$ is a fairly strong L1 penalty, enough to zero most of them.''',
        r'''So the output came from <code>Lasso(alpha=0.5)</code>.''',
    ],
    wrong={'A': r'''Ridge shrinks but gives non-zero values.''',
           'B': r'''PCA is not a regression model and has no coef_ of this kind.''',
           'C': r'''Even a huge $\alpha$ makes Ridge coefficients tiny, but not exactly 0.0.''',
           'E': r'''OLS gives generally non-zero coefficients.'''},
    tip=r'''Exact zeros → Lasso.''')

# ---------------------------------------------------------------- 7.5 over-fitting & CV
E[52] = dict(
    idea=r'''<strong>Over-fitting</strong>: the model learns the training data (including noise) too well, so it does great on training data but poorly on new (test) data.''',
    steps=[
        r'''Low training error → it fits the training data very closely.''',
        r'''High test error → it fails to generalize.''',
        r'''This gap is the clearest sign of over-fitting.''',
    ],
    wrong={'A': r'''Low error everywhere is a good model.''',
           'B': r'''That is unusual (luck or a data problem), not over-fitting.''',
           'D': r'''Having an intercept is normal.''',
           'E': r'''High error on both is <em>under</em>-fitting.'''},
    tip=r'''Train low / test high → over-fit. Both high → under-fit.''')

E[53] = dict(
    idea=r'''Cross-validation methods split data into training and validation parts in different ways: holdout, k-fold, leave-one-out and Monte-Carlo (repeated random splits).''',
    steps=[
        r'''Holdout, k-fold, leave-one-out and Monte-Carlo are all ways to split and evaluate.''',
        r'''A <strong>z-score</strong> is a standardization, $(x - \mu)/\sigma$, not a validation scheme.''',
    ],
    wrong={'A': r'''Monte-Carlo CV repeatedly draws random train/test splits.''',
           'B': r'''Holdout is a single train/test split.''',
           'C': r'''k-fold splits the data into k folds and rotates the test fold.''',
           'D': r'''Leave-one-out is k-fold with k = n.'''},
    tip=r'''If an option is a scaling or statistic name (z-score, min-max), it is not a CV method.''')

E[54] = dict(
    idea=r'''In <strong>k-fold</strong> CV the data are split into k equal folds. The model is trained k times, each time on k−1 folds and tested on the remaining fold, so every record is tested exactly once.''',
    steps=[
        r'''$k = 5$, $n = 500$, so each fold has $500/5 = 100$ records.''',
        r'''Each round trains on $4 \times 100 = 400$ records and tests on the other 100.''',
        r'''Repeated 5 times with a different test fold → every record is in the test set exactly once.''',
    ],
    wrong={'B': r'''Training and testing on the same data is not CV.''',
           'C': r'''Reversed: training uses 4 folds (400), testing 1 fold (100).''',
           'D': r'''That is leave-one-out CV (k = n).''',
           'E': r'''Bootstrap sampling with replacement is bagging, not k-fold.'''},
    tip=r'''k-fold: train on (k−1)/k of the data, test on 1/k, k times.''')

E[55] = dict(
    idea=r'''<code>RidgeCV</code> tries each $\alpha$ in the list with internal cross-validation, keeps the best one and refits Ridge with it on the whole training set.''',
    steps=[
        r'''<code>alphas=[0.1, 1, 10], cv=5</code>: 5-fold CV picks the best of the three $\alpha$ values.''',
        r'''<code>.fit(X_train, y_train)</code>: everything happens on the training data only.''',
        r'''<code>predict(X_test)</code> then <code>mean_squared_error(y_test, y_pred)</code> → the <strong>test</strong> MSE.''',
        r'''<code>fit_intercept=False</code> just means no intercept is fitted (e.g. centred data).''',
    ],
    wrong={'A': r'''It is not fixed at 10: CV chooses among all three. And the MSE is on test data.''',
           'C': r'''It is RidgeCV, not LassoCV.''',
           'D': r'''It is Ridge (penalized), not OLS.''',
           'E': r'''No correlation matrix is involved.'''},
    tip=r'''XxxCV = "pick α by CV, then refit". Check which data go into fit vs predict.''')

E[56] = dict(
    idea=r'''After fitting, <code>RidgeCV</code>/<code>LassoCV</code> store the chosen penalty in <code>alpha_</code> (trailing underscore = learned).''',
    steps=[
        r'''LassoCV tried the 5 alphas with 10-fold CV.''',
        r'''The selected one is stored in <code>reg3.alpha_</code>.''',
    ],
    wrong={'A': r'''There is no <code>best_alpha_</code> attribute in scikit-learn.''',
           'B': r'''<code>coef_</code> holds the fitted coefficients.''',
           'C': r'''<code>intercept_</code> is the intercept (0 here since fit_intercept=False).''',
           'E': r'''No <code>penalty_</code> attribute exists.'''},
    tip=r'''Learned attributes end with "_": alpha_, coef_, intercept_, labels_, cluster_centers_.''')

E[57] = dict(
    idea=r'''<strong>Data leakage</strong> happens when information from the test set influences model building. The scaler's mean and standard deviation must come from training data only.''',
    steps=[
        r'''<code>StandardScaler.fit</code> computes a mean and standard deviation per column.''',
        r'''If it were fitted on all data, test-set statistics would leak into the training pipeline.''',
        r'''So: fit on training data, then <em>transform</em> both training and test data with those same statistics.''',
        r'''This keeps the test set truly "unseen" and the test error honest.''',
    ],
    wrong={'A': r'''A StandardScaler does not use the labels at all.''',
           'B': r'''A fitted scaler can transform any data with the same columns.''',
           'C': r'''Nothing implies the test data have zero variance.''',
           'D': r'''No procedure guarantees a zero test MSE.'''},
    tip=r'''Every "fit" (scaler, PCA, model) uses training data only; test data are only "transformed" or "predicted".''')

E[58] = dict(
    idea=r'''Read the intercept where the line crosses $x = 0$, and the slope from the line's direction: falling means a negative slope.''',
    steps=[
        r'''At $x = 0$ the fitted line is at about $y = 8$, so $\beta_0 > 0$.''',
        r'''Going right, the line falls (to about 2 at $x = 10$), so $\beta_1 < 0$ (roughly $(2-8)/10 = -0.6$).''',
        r'''So $\beta_0 > 0$ and $\beta_1 < 0$.''',
    ],
    wrong={'A': r'''The line goes down, so the slope is not positive.''',
           'B': r'''The line does not pass through the origin; at $x = 0$, $y \approx 8$.''',
           'D': r'''The intercept is above zero.''',
           'E': r'''Both signs are wrong.'''},
    tip=r'''Intercept = height at x = 0 (check the axis starts at 0). Slope sign = uphill (+) or downhill (−).''')

# ---------------------------------------------------------------- 8.1 classification basics
E[59] = dict(
    idea=r'''Choose the method by the <strong>type of the output</strong>: numerical output → regression; categorical output → <strong>classification</strong>; no output at all → clustering/PCA.''',
    steps=[
        r'''There is an output column (Pass/Fail), so this is supervised learning.''',
        r'''The output is categorical (classes), so it is <strong>classification</strong>.''',
        r'''Numerical inputs are fine; the output type decides.''',
    ],
    wrong={'A': r'''Correlation measures association between numerical variables; it does not learn a classifier.''',
           'C': r'''Regression predicts a numerical output.''',
           'D': r'''Clustering is unsupervised and ignores the output column.''',
           'E': r'''PCA reduces the inputs; it does not learn the input→output relationship.'''},
    tip=r'''Look at the output column only: numbers → regression, categories → classification, missing → unsupervised.''')

E[60] = dict(
    idea=r'''Machine-learning vocabulary: inputs = <strong>features</strong> (attributes, independent variables); output = <strong>label</strong> (class, target, dependent variable).''',
    steps=[
        r'''Input (independent) variables → features.''',
        r'''Output (dependent) variable → label.''',
        r'''So the blanks read "features; label".''',
    ],
    wrong={'B': r'''Swapped.''',
           'C': r'''Residuals are regression errors and the intercept is a coefficient.''',
           'D': r'''Clusters and centroids are clustering terms.''',
           'E': r'''Components and scores are PCA terms.'''},
    tip=r'''Features go in, the label comes out.''')

E[61] = dict(
    idea=r'''<strong>Supervised</strong> learning trains on records whose correct output (label) is known, in order to predict it for new records.''',
    steps=[
        r'''Predicting yes/no subscription for a new customer uses past records where the outcome is known.''',
        r'''Known labels used for training → supervised (here: classification).''',
    ],
    wrong={'A': r'''A dendrogram comes from hierarchical clustering, which is unsupervised.''',
           'C': r'''Correlation is descriptive statistics, not learning a predictor.''',
           'D': r'''No group information = no labels → unsupervised clustering.''',
           'E': r'''PCA is unsupervised dimensionality reduction.'''},
    tip=r'''Ask: "Is there a known answer column used for training?" Yes → supervised.''')

# ---------------------------------------------------------------- 8.2 entropy & information gain
E[62] = dict(
    idea=r'''Entropy $E = -\sum p_i\log_2 p_i$ measures impurity. It is <strong>0 when one class has probability 1</strong> (a pure node) and largest when classes are equally likely.''',
    steps=[
        r'''For $E = 0$, every term $-p_i\log_2 p_i$ must be 0.''',
        r'''That happens only when one $p_i = 1$ (since $\log_2 1 = 0$) and the others are 0.''',
        r'''So every record in the subset belongs to the <strong>same class</strong>: a pure node, i.e. a leaf.''',
    ],
    wrong={'A': r'''Size is irrelevant; even a large pure node has entropy 0.''',
           'B': r'''Entropy says nothing about missing values.''',
           'C': r'''Equal probabilities give the <em>maximum</em> entropy (1 bit for two classes).''',
           'D': r'''Entropy is computed from class proportions; the label is categorical.'''},
    tip=r'''Entropy 0 = pure; entropy 1 (two classes) = 50/50.''')

E[63] = dict(
    idea=r'''Entropy of a node: $E = -\sum p_i\log_2 p_i$ using the class proportions in that node.''',
    steps=[
        r'''Proportions: $p_{Yes} = 8/10 = 0.8$, $p_{No} = 2/10 = 0.2$.''',
        r'''$\log_2 0.8 = -0.3219$ and $\log_2 0.2 = -2.3219$.''',
        r'''$E = -[0.8(-0.3219) + 0.2(-2.3219)] = 0.2575 + 0.4644 = 0.7219$.''',
        r'''Answer ≈ <strong>0.722 bits</strong>.''',
    ],
    wrong={'B': r'''0.278 = 1 − 0.722. Entropy is not "one minus" anything.''',
           'C': r'''1.000 is for a 50/50 node.''',
           'D': r'''0.5 is not produced by the formula.''',
           'E': r'''0.2 is just the minority proportion.'''},
    tip=r'''Memorize: H(0.5)=1, H(0.8)=H(0.2)≈0.722, H(0.75)≈0.811, H(1/3)≈0.918, H(0.9)≈0.469. These appear again and again.''')

E[64] = dict(
    idea=r'''Entropy works for any number of outcomes: sum $-p_i\log_2 p_i$ over all of them.''',
    steps=[
        r'''$\log_2 0.3 = -1.737$, so each 0.3 outcome contributes $0.3 \times 1.737 = 0.521$.''',
        r'''Two such outcomes (red and blue): $2 \times 0.521 = 1.042$.''',
        r'''$\log_2 0.4 = -1.322$, so green contributes $0.4 \times 1.322 = 0.529$.''',
        r'''Total $E = 1.042 + 0.529 = 1.571$ bits.''',
    ],
    wrong={'A': r'''0.971 is the entropy of a two-outcome 0.4/0.6 split; the third outcome is missing.''',
           'B': r'''1/3 is a probability, not an entropy.''',
           'C': r'''1.089 is the same calculation with natural log (nats), not log base 2.''',
           'E': r'''With three outcomes, entropy can exceed 1 (max $\log_2 3 = 1.585$).'''},
    tip=r'''With k classes the maximum entropy is $\log_2 k$; 1.571 is close to the max 1.585 because the probabilities are nearly equal.''')

E[65] = dict(
    idea=r'''<code>scipy.stats.entropy</code> uses the <strong>natural log</strong> unless <code>base=2</code> is given. It also normalizes counts automatically.''',
    steps=[
        r'''Bits require log base 2.''',
        r'''<code>entropy(df['Target'].value_counts() / len(df.index))</code> has proportions but <strong>no base=2</strong>, so it returns nats, not bits.''',
        r'''All other options either compute $-\sum p\log_2 p$ by hand or pass <code>base=2</code>.''',
    ],
    wrong={'A': r'''Hand-written $-\sum p\log_2 p$ with normalized counts: correct bits.''',
           'B': r'''Proportions with base=2: correct.''',
           'D': r'''<code>normalize=True</code> gives proportions, with base=2: correct.''',
           'E': r'''Raw counts are fine: scipy normalizes them to probabilities itself; base=2: correct.'''},
    tip=r'''The base is the only trap here. scipy's default base is e.''')

E[66] = dict(
    idea=r'''Conditional entropy $E(\text{Placed} \mid \text{Intern}) = \sum_j p_j\,E(\text{Placed in group } j)$: split by Intern, compute each group's entropy and take the weighted average by group size.''',
    steps=[
        r'''Intern = Yes: records 1, 2, 3, 4, 5, 6, 12 (7 records). Placed Yes: 1, 2, 4, 5, 12 = 5; No: 3, 6 = 2. $E = H(5/7) = -(\tfrac{5}{7}\log_2\tfrac{5}{7} + \tfrac{2}{7}\log_2\tfrac{2}{7}) = 0.347 + 0.516 = 0.863$.''',
        r'''Intern = No: records 7, 8, 9, 10, 11 (5 records). Placed Yes: only 7 = 1; No: 4. $E = H(1/5) = 0.722$.''',
        r'''Weighted average: $\tfrac{7}{12}(0.863) + \tfrac{5}{12}(0.722) = 0.503 + 0.301 = 0.804$.''',
    ],
    wrong={'A': r'''0.650 does not come from any correct weighting.''',
           'B': r'''0.918 is H(1/3) or H(2/3) (the entropy for Club groups), not Intern.''',
           'C': r'''1.000 is E(Placed) itself (6 Yes, 6 No), before splitting.''',
           'D': r'''0.196 = 1 − 0.804 is the <em>information gain</em> of Intern, not the conditional entropy.'''},
    tip=r'''Group, count, entropy per group, weight by group size. Keep a tally table on paper.''')

E[67] = dict(
    idea=r'''Information gain $IG = E(\text{Placed}) - E(\text{Placed} \mid \text{CGPA})$: how much splitting on CGPA reduces impurity.''',
    steps=[
        r'''$E(\text{Placed})$: 6 Yes, 6 No → 1.000.''',
        r'''CGPA = Low: records 3, 6, 9 → all No → $E = 0$.''',
        r'''CGPA = Medium: 2, 5, 8, 11 → Yes: 2, 5; No: 8, 11 → 2/2 → $E = 1$.''',
        r'''CGPA = High: 1, 4, 7, 10, 12 → Yes: 1, 4, 7, 12; No: 10 → 4/1 → $E = H(0.8) = 0.722$.''',
        r'''$E(\text{Placed}\mid\text{CGPA}) = \tfrac{3}{12}(0) + \tfrac{4}{12}(1) + \tfrac{5}{12}(0.722) = 0 + 0.333 + 0.301 = 0.634$.''',
        r'''$IG = 1 - 0.634 = 0.366$.''',
    ],
    wrong={'A': r'''0.634 is the conditional entropy, not the gain.''',
           'B': r'''0.196 is the gain for Intern (Q66).''',
           'C': r'''1.000 is E(Placed).''',
           'E': r'''0.082 is the gain for Club.'''},
    tip=r'''A pure group (entropy 0) is what makes CGPA's gain big: the Low group is perfectly "No".''')

E[68] = dict(
    idea=r'''ID3/entropy trees put at the root the feature with the <strong>highest information gain</strong>.''',
    steps=[
        r'''Intern: $IG = 1 - 0.804 = 0.196$ (Q66).''',
        r'''CGPA: $IG = 0.366$ (Q67).''',
        r'''Club: Yes = records 1, 3, 5, 7, 11, 12 → Placed 4 Yes / 2 No → 0.918; No = 2, 4, 6, 8, 9, 10 → 2 Yes / 4 No → 0.918. $E = 0.918$, $IG = 0.082$.''',
        r'''Highest: <strong>CGPA</strong> (0.366), which matches the root split "CGPA &lt;= 0.5" in Figure 1.''',
    ],
    wrong={'A': r'''Intern's gain 0.196 is second.''',
           'C': r'''Placed is the label; it is never a splitting feature.''',
           'D': r'''Club's gain 0.082 is the smallest.''',
           'E': r'''The gains differ.'''},
    tip=r'''You can confirm with the figure: the root node's feature is the highest-gain one.''')

# ---------------------------------------------------------------- 8.3 reading the tree
E[69] = dict(
    idea=r'''Follow each rule down the tree. Each node's condition is "True → left, False → right". Encodings: CGPA Low=0, Medium=1, High=2; Intern/Club No=0, Yes=1.''',
    steps=[
        r'''Tree: root <code>CGPA &lt;= 0.5</code> (Low) → leaf No. Otherwise <code>Intern &lt;= 0.5</code> (Intern = No) → <code>CGPA &lt;= 1.5</code> (Medium) → leaf No; High → <code>Club &lt;= 0.5</code> → No (Club No) / Yes (Club Yes). Intern = Yes (with CGPA ≥ Medium) → leaf Yes.''',
        r'''Rule "CGPA = Medium AND Intern = No": not Low → Intern = No (left) → CGPA ≤ 1.5 true → <strong>No</strong>. ✓''',
    ],
    wrong={'A': r'''CGPA = Low goes straight to the root's left leaf: <strong>No</strong>, regardless of Intern.''',
           'B': r'''High CGPA with Intern = No still depends on Club (Yes only if Club = Yes), so the rule is not always true.''',
           'D': r'''Intern = Yes with Low CGPA gives No (root left leaf).''',
           'E': r'''High + Club Yes: Intern = Yes → Yes; Intern = No → Club = Yes → Yes. Never No.'''},
    tip=r'''Convert categories to codes first, then follow "condition true → left".''')

E[70] = dict(
    idea=r'''The root node shows statistics for the whole training set: <code>samples</code> = number of records, <code>value = [No, Yes]</code> = class counts (classes in sorted order 0, 1).''',
    steps=[
        r'''Root: samples = 12, value = [6, 6].''',
        r'''The order is [class 0 = No, class 1 = Yes], so 6 are Yes.''',
    ],
    wrong={'B': r'''6 is the number of Yes, not the total.''',
           'C': r'''9 is the number reaching the second node (CGPA ≠ Low).''',
           'D': r'''The Yes count at the root is 6.''',
           'E': r'''1.0 is the root's entropy, not a record count.'''},
    tip=r'''value = [count of class 0, count of class 1]. With No=0, Yes=1, the second number is Yes.''')

E[71] = dict(
    idea=r'''Read the node's own box: <code>samples</code> and <code>value</code>.''',
    steps=[
        r'''The <code>Club &lt;= 0.5</code> node shows samples = 2, value = [1, 1].''',
        r'''Check with data: records with CGPA High and Intern = No are 7 (Club Yes, Placed Yes) and 10 (Club No, Placed No) → 1 No and 1 Yes. ✓''',
    ],
    wrong={'A': r'''That describes one of its children (a leaf).''',
           'C': r'''Its value is [1, 1], not [2, 0].''',
           'D': r'''That is the <code>Intern &lt;= 0.5</code> node.''',
           'E': r'''That is the <code>CGPA &lt;= 1.5</code> node.'''},
    tip=r'''Each box describes the records that reached it, before its own split.''')

E[72] = dict(
    idea=r'''A tree only needs the features on the path the record actually takes. A missing value elsewhere does not matter.''',
    steps=[
        r'''Root: CGPA High (2) ≤ 0.5? No → right.''',
        r'''<code>Intern &lt;= 0.5</code>? Intern = Yes (1) → No → right → leaf <strong>Yes</strong>.''',
        r'''Club was never tested on this path, so the missing value is irrelevant. Prediction: <strong>Yes</strong>.''',
    ],
    wrong={'A': r'''A leaf gives a definite class; there is no draw here.''',
           'B': r'''The prediction can be made because Club is not on the path.''',
           'D': r'''The path ends in a Yes leaf.''',
           'E': r'''Club is only tested on the Intern = No branch.'''},
    tip=r'''Trace the path first; only then worry about missing values.''')

E[73] = dict(
    idea=r'''Accuracy = correct predictions / number of records. Classify each test record with the tree and compare with its true label.''',
    steps=[
        r'''T1 (Intern Yes, CGPA Low): CGPA ≤ 0.5 → No. True: No ✓''',
        r'''T2 (No, High, Club Yes): not Low → Intern = No → CGPA High (not ≤ 1.5) → Club = Yes (not ≤ 0.5) → Yes. True: Yes ✓''',
        r'''T3 (No, Medium, Yes): not Low → Intern = No → CGPA ≤ 1.5 → No. True: Yes ✗''',
        r'''T4 (Yes, Medium, No): not Low → Intern = Yes → Yes. True: Yes ✓''',
        r'''3 correct out of 4 → accuracy = <strong>0.75</strong>.''',
    ],
    wrong={'B': r'''That is the error rate (1 wrong out of 4), not the accuracy.''',
           'C': r'''T3 is misclassified.''',
           'D': r'''Three records are correct.''',
           'E': r'''Two correct would be 0.5; there are three.'''},
    tip=r'''Write "pred / true / ✓✗" next to each record.''')

E[74] = dict(
    idea=r'''Using the booklet's definitions: <strong>support</strong> = number of records the rule predicts correctly; <strong>accuracy</strong> = support ÷ number of records the rule applies to (its IF part).''',
    steps=[
        r'''Rule applies where Intern = Yes: records 1, 2, 3, 4, 5, 6, 12 → 7 records.''',
        r'''Correct (Placed = Yes) among them: 1, 2, 4, 5, 12 → 5. Support = 5.''',
        r'''Accuracy = 5/7 = 71.4%.''',
    ],
    wrong={'A': r'''41.7% = 5/12 divides by all records instead of those the rule applies to.''',
           'B': r'''7 is the number of records the rule applies to, not the correct ones; 58.3% = 7/12.''',
           'C': r'''Support is 5, not 7.''',
           'E': r'''83.3% = 5/6 uses the wrong denominator.'''},
    tip=r'''Denominator = records matching the IF part, never the whole data set.''')

E[75] = dict(
    idea=r'''Same definitions as Q74, but now the THEN part predicts Intern (association rules can predict any attribute).''',
    steps=[
        r'''Applies where Club = Yes: records 1, 3, 5, 7, 11, 12 → 6 records.''',
        r'''Correct (Intern = Yes): 1, 3, 5, 12 → 4. Support = 4.''',
        r'''Accuracy = 4/6 = 66.7%.''',
    ],
    wrong={'A': r'''6 counts all Club = Yes records, not the correct ones.''',
           'B': r'''57.1% = 4/7 divides by the number of Intern = Yes records (the wrong side).''',
           'C': r'''33.3% = 4/12 divides by all records.''',
           'D': r'''Support is 4, not 6.'''},
    tip=r'''For "IF A THEN B": count A first (denominator), then A and B together (support).''')

# ---------------------------------------------------------------- 8.4 ensembles
E[76] = dict(
    idea=r'''A random forest classifies with every tree and takes a <strong>simple majority vote</strong> (no weights).''',
    steps=[
        r'''Record: Intern = 0, CGPA = 1, Club = 1.''',
        r'''Tree 1: Club ≤ 0.5? No → CGPA ≤ 1.0? Yes → <strong>No</strong>.''',
        r'''Tree 2: Intern ≤ 0.5? Yes → CGPA ≤ 1.5? Yes → <strong>No</strong>.''',
        r'''Tree 3: Intern ≤ 0.5? Yes → Club ≤ 0.5? No → <strong>Yes</strong>.''',
        r'''Votes: No 2, Yes 1 → forest predicts <strong>No</strong>. So "Tree 3 predicts Yes, and the forest predicts No."''',
    ],
    wrong={'A': r'''Tree 2 predicts No.''',
           'B': r'''Every tree has an equal vote; the order of the trees does not matter.''',
           'C': r'''Tree 1 predicts No (CGPA = 1 ≤ 1.0).''',
           'E': r'''Weights α belong to AdaBoost; random forests use an unweighted vote.'''},
    tip=r'''Watch "≤" boundaries: CGPA = 1 satisfies "CGPA ≤ 1.00".''')

E[77] = dict(
    idea=r'''AdaBoost is a <strong>weighted vote</strong>: each stump votes for a class with weight α, and the class with the larger total α wins.''',
    steps=[
        r'''Record: Intern = 0, CGPA = 2, Club = 0.''',
        r'''Stump 1 (α = 1.10): CGPA ≤ 0.5? No → <strong>Yes</strong>.''',
        r'''Stump 2 (α = 1.61): Intern ≤ 0.5? Yes → <strong>No</strong>.''',
        r'''Stump 3 (α = 1.61): CGPA ≤ 1.5? No → <strong>Yes</strong>.''',
        r'''Totals: Yes = 1.10 + 1.61 = 2.71; No = 1.61. Yes wins.''',
    ],
    wrong={'A': r'''2.71 ≠ 1.61, so it is not a tie.''',
           'B': r'''The single largest weight does not decide; totals do (and Stump 3 has the same weight as Stump 2).''',
           'C': r'''The order of stumps does not decide.''',
           'D': r'''The totals are swapped: Yes has 2.71.'''},
    tip=r'''Random forest: count votes. AdaBoost: add up α per class.''')

E[78] = dict(
    idea=r'''A <strong>decision stump</strong> is the simplest tree: one split (depth 1) with two leaves. AdaBoost typically uses stumps as weak learners.''',
    steps=[
        r'''"Stump" = a tree cut right after its first split.''',
        r'''It tests one feature against one threshold and predicts a class for each side.''',
    ],
    wrong={'B': r'''That is the opposite: a deep, unlimited tree.''',
           'C': r'''A tree without leaves cannot predict anything.''',
           'D': r'''A rule with no condition is a "zero-rule" (majority) classifier, not a stump.''',
           'E': r'''A one-tree forest is just a (usually deep) tree.'''},
    tip=r'''Stump = depth 1 = 1 split = 2 leaves.''')

E[79] = dict(
    idea=r'''Random forests add randomness in two ways: bootstrap samples of <strong>records</strong> for each tree, and a random subset of <strong>features</strong> at each split. <code>max_features</code> controls the second.''',
    steps=[
        r'''<code>max_features='sqrt'</code>: at each node, about $\sqrt{p}$ features (out of $p$) are drawn at random and only those are considered for the best split.''',
        r'''This decorrelates the trees, making the average vote more powerful.''',
    ],
    wrong={'A': r'''That is <code>min_samples_leaf</code>.''',
           'C': r'''That is controlled by bootstrap / <code>max_samples</code>.''',
           'D': r'''That is <code>n_estimators</code> (100 here).''',
           'E': r'''That is <code>max_depth</code>.'''},
    tip=r'''Map each parameter: n_estimators → trees, max_features → features per split, max_depth → depth.''')

E[80] = dict(
    idea=r'''<strong>Bagging</strong> = bootstrap aggregating. Each model gets a <strong>bootstrap sample</strong>: n records drawn at random <strong>with replacement</strong> from the training set.''',
    steps=[
        r'''With replacement means some records appear several times and others not at all (about 37% are left out of each sample).''',
        r'''Each tree sees a slightly different data set, so the trees differ, and averaging them reduces variance.''',
    ],
    wrong={'A': r'''Without replacement (and with the same size) would just reproduce the same data set.''',
           'B': r'''Focusing on misclassified records is the idea of boosting.''',
           'D': r'''No synthetic records are generated.''',
           'E': r'''Non-overlapping folds are k-fold cross-validation.'''},
    tip=r'''Bootstrap = with replacement, same size as the original.''')

E[81] = dict(
    idea=r'''<strong>Bagging</strong>: models are independent (parallel) on bootstrap samples, so averaging reduces <strong>variance</strong>. <strong>Boosting</strong>: models are sequential, each fixes earlier errors, which reduces <strong>bias</strong>.''',
    steps=[
        r'''Bagging (e.g. random forest) averages many high-variance deep trees → more stable.''',
        r'''Boosting (e.g. AdaBoost) chains weak, high-bias learners, re-weighting the mistakes → more accurate.''',
    ],
    wrong={'A': r'''The roles are swapped.''',
           'B': r'''Boosting models depend on each other, so they must run sequentially (slower to parallelize).''',
           'C': r'''Both train many models, not a single tree.''',
           'E': r'''Swapped: boosting uses the weighted vote (α), bagging a simple majority.'''},
    tip=r'''Bagging → parallel → variance ↓. Boosting → sequential → bias ↓.''')

E[82] = dict(
    idea=r'''After each round, AdaBoost <strong>increases</strong> the weights of misclassified records and <strong>decreases</strong> those of correctly classified ones, then normalizes the weights to sum to 1.''',
    steps=[
        r'''Misclassified records become more important, so the next learner focuses on them.''',
        r'''Normalization keeps the weights a probability distribution.''',
    ],
    wrong={'A': r'''No record is deleted; only its weight changes.''',
           'C': r'''Weights change systematically, not randomly.''',
           'D': r'''Correct records are kept, with lower weight.''',
           'E': r'''Sample weights do change; that is the core of AdaBoost.'''},
    tip=r'''Mistakes up, correct ones down, then normalize.''')

E[83] = dict(
    idea=r'''The learner weight $\alpha = \tfrac{1}{2}\ln\frac{1-\varepsilon}{\varepsilon}$ grows as the error $\varepsilon$ <strong>falls</strong>. More accurate learners get a bigger say.''',
    steps=[
        r'''$\varepsilon = 0.5$ (random guessing) gives $\alpha = 0$.''',
        r'''Smaller $\varepsilon$ makes the fraction bigger, so $\alpha$ is bigger.''',
        r'''So α is higher when the learner has a <strong>lower error rate</strong>.''',
    ],
    wrong={'A': r'''Depth is not part of the α formula.''',
           'B': r'''Position in the sequence does not matter.''',
           'C': r'''The number of features does not enter α.''',
           'D': r'''Higher error gives a lower α.'''},
    tip=r'''α measures how much to trust a learner: accurate → trusted.''')

E[84] = dict(
    idea=r'''<code>AdaBoostClassifier(estimator=…)</code> takes the <strong>base (weak) learner</strong> to boost, typically <code>DecisionTreeClassifier(max_depth=1)</code> (a stump).''',
    steps=[
        r'''The other arguments are shown separately: n_estimators=6 (number of learners), learning_rate=0.5.''',
        r'''The remaining slot, <code>estimator=XYZ</code>, is the model to repeat.''',
    ],
    wrong={'B': r'''The learning rate is given separately (0.5).''',
           'C': r'''No such parameter here.''',
           'D': r'''Metrics are not passed to AdaBoostClassifier.''',
           'E': r'''The number of learners is n_estimators (6).'''},
    tip=r'''estimator = what model; n_estimators = how many of it.''')

E[85] = dict(
    idea=r'''Boosting keeps increasing the weights of misclassified records. If those records are <strong>noise or outliers</strong>, the model chases them and over-fits.''',
    steps=[
        r'''Noisy labels are "always wrong", so their weights keep growing round after round.''',
        r'''Later learners concentrate on fitting noise → poor generalization.''',
    ],
    wrong={'A': r'''Trees do not require uncorrelated inputs.''',
           'B': r'''Combining many weak learners reduces bias; boosting does not always under-fit.''',
           'D': r'''Boosting is sequential by design; this is not a limitation of that kind.''',
           'E': r'''AdaBoost is a classification method.'''},
    tip=r'''Noise + boosting = over-fitting risk.''')

E[86] = dict(
    idea=r'''A deep, unpruned tree can grow until every leaf is pure. It memorizes noise (<strong>over-fits</strong>), and small data changes produce a very different tree (<strong>high variance</strong>).''',
    steps=[
        r'''Each extra split can isolate even single noisy records.''',
        r'''Since splits are chosen greedily from the top, a small change near the root changes the whole tree.''',
        r'''This is exactly why random forests average many trees.''',
    ],
    wrong={'A': r'''Trees handle multiple classes naturally.''',
           'C': r'''Trees split on thresholds; scaling is not needed.''',
           'D': r'''Deep trees are too complex, not too simple.''',
           'E': r'''Rules are easy to read from a tree; that is one of its strengths.'''},
    tip=r'''Single deep tree: low bias, high variance. Forest: lower variance.''')

# ---------------------------------------------------------------- 8.5 metrics
E[87] = dict(
    idea=r'''Diagonal cells of a confusion matrix are correct predictions; off-diagonal cells are mistakes. A good classifier concentrates the counts on the diagonal.''',
    steps=[
        r'''Each diagonal cell = predicted class equals actual class.''',
        r'''Off-diagonal = confusion between classes.''',
        r'''Good model → large diagonal, near-zero off-diagonal.''',
    ],
    wrong={'B': r'''Equal sums would mean 50% accuracy.''',
           'C': r'''Equal entries means the model is guessing.''',
           'D': r'''That is a terrible (systematically wrong) classifier.''',
           'E': r'''A confusion matrix is always square (classes × classes).'''},
    tip=r'''Accuracy = diagonal sum / total.''')

E[88] = dict(
    idea=r'''First locate TP, FN, FP, TN using the orientation given (<strong>rows = predicted, columns = actual</strong>). Sensitivity (recall, TPR) = TP / (TP + FN) = share of actual positives found.''',
    steps=[
        r'''TP = predicted +, actual + = 40. FN = predicted −, actual + = 20.''',
        r'''FP = predicted +, actual − = 10. TN = predicted −, actual − = 30.''',
        r'''Actual positives = column total = 40 + 20 = 60.''',
        r'''Sensitivity = 40 / 60 = 0.667.''',
    ],
    wrong={'A': r'''0.708 is the balanced accuracy (Q90).''',
           'B': r'''0.750 is the specificity, TN/(TN+FP) = 30/40.''',
           'D': r'''0.700 is the accuracy, (40+30)/100.''',
           'E': r'''0.800 is the precision, 40/50 (Q89).'''},
    tip=r'''Every option here is a real metric of the same matrix, so the orientation (rows/columns) is everything.''')

E[89] = dict(
    idea=r'''Precision = TP / (TP + FP) = of everything predicted positive, the share that really is positive.''',
    steps=[
        r'''Predicted positive = row total = TP + FP = 40 + 10 = 50.''',
        r'''Precision = 40 / 50 = 0.800.''',
    ],
    wrong={'A': r'''0.750 is the specificity.''',
           'B': r'''0.700 is the accuracy.''',
           'C': r'''0.667 is the sensitivity (Q88).''',
           'D': r'''0.708 is the balanced accuracy.'''},
    tip=r'''Precision divides by the <em>predicted</em> positives; recall divides by the <em>actual</em> positives.''')

E[90] = dict(
    idea=r'''Balanced accuracy averages the recall of each class, so it is not fooled by class imbalance: $BA = (TPR + TNR)/2$.''',
    steps=[
        r'''TPR = TP/(TP + FN) = 40/60 = 0.667.''',
        r'''TNR (specificity) = TN/(TN + FP) = 30/40 = 0.750.''',
        r'''BA = (0.667 + 0.750)/2 = 1.417/2 = 0.708.''',
    ],
    wrong={'A': r'''0.700 is the plain accuracy (70/100).''',
           'B': r'''0.667 is TPR alone.''',
           'C': r'''0.750 is TNR alone.''',
           'E': r'''0.800 is precision.'''},
    tip=r'''BA = average of the two "column-wise" recalls.''')

E[91] = dict(
    idea=r'''In scikit-learn the matrix is <strong>rows = actual, columns = predicted</strong>, with labels in order [0, 1]: <code>[[TN, FP], [FN, TP]]</code>.''',
    steps=[
        r'''Printed <code>[[50 10] [ 5 35]]</code> → TN = 50, FP = 10, FN = 5, TP = 35.''',
        r'''False negative = actual 1, predicted 0 → row 1, column 0 → <strong>5</strong>.''',
    ],
    wrong={'A': r'''35 is TP.''',
           'C': r'''10 is FP (actual 0, predicted 1). Reading with the lecture-note orientation by mistake gives this.''',
           'D': r'''50 is TN.''',
           'E': r'''15 = 10 + 5 is all errors (FP + FN).'''},
    tip=r'''This booklet uses BOTH orientations: lecture notes (rows = predicted) and sklearn (rows = actual). Read the question's statement every time.''')

E[92] = dict(
    idea=r'''Multi-class accuracy = sum of the diagonal / sum of all cells.''',
    steps=[
        r'''Diagonal: 15 + 20 + 16 = 51.''',
        r'''Total: row sums 18 + 23 + 19 = 60.''',
        r'''Accuracy = 51/60 = 0.85.''',
    ],
    wrong={'A': r'''0.90 would need 54 correct.''',
           'B': r'''0.95 would need 57 correct.''',
           'C': r'''0.75 would need 45 correct.''',
           'E': r'''0.65 would need 39 correct.'''},
    tip=r'''Orientation does not matter for overall accuracy: the diagonal is the same either way.''')

E[93] = dict(
    idea=r'''With imbalanced data, accuracy can look great for a useless model. Always check the per-class metrics.''',
    steps=[
        r'''Predicting No for everyone: TN = 950, FN = 50, TP = 0, FP = 0.''',
        r'''Accuracy = 950/1000 = 95%.''',
        r'''Sensitivity (Yes) = TP/(TP + FN) = 0/50 = 0. The model never finds a positive.''',
        r'''So: accuracy 95%, sensitivity 0.''',
    ],
    wrong={'A': r'''Accuracy is 95%, not 50%.''',
           'B': r'''Precision = 0/(0 + 0) is undefined (no positive predictions), not 1.''',
           'C': r'''Specificity = 950/950 = 1, not 0.''',
           'D': r'''BA = (0 + 1)/2 = 50%, which correctly exposes the useless model.'''},
    tip=r'''A "predict the majority class" model: accuracy = majority share, BA = 50%.''')

E[94] = dict(
    idea=r'''When <strong>false negatives</strong> are dangerous (missing a sick person), maximize <strong>sensitivity (recall)</strong> = TP/(TP + FN).''',
    steps=[
        r'''A missed sick person is an FN.''',
        r'''Sensitivity rises only when FN falls (for fixed actual positives).''',
        r'''So sensitivity should be as high as possible.''',
    ],
    wrong={'B': r'''Specificity is about correctly clearing healthy people (FP side).''',
           'C': r'''Accuracy can be high while missing most sick people (see Q93).''',
           'D': r'''Entropy is a tree-splitting measure, not an evaluation metric.''',
           'E': r'''Precision matters when false positives are costly.'''},
    tip=r'''Costly FN → sensitivity/recall. Costly FP → precision (or specificity).''')

# ---------------------------------------------------------------- 9.1 clustering basics
E[95] = dict(
    idea=r'''<strong>Supervised</strong> learning trains on records with known labels (true answers). <strong>Unsupervised</strong> learning (clustering, PCA) has no labels and looks for structure in the inputs alone.''',
    steps=[
        r'''Supervised: the label column is known, so the model learns inputs → label (classification/regression).''',
        r'''Unsupervised: no label column; the algorithm groups or summarizes records by similarity.''',
    ],
    wrong={'A': r'''Supervised models are exactly the ones evaluated on test data with known labels.''',
           'B': r'''Unsupervised learning does not predict labels at all, so "more accurate" does not apply.''',
           'D': r'''Using a distance does not make a method supervised. Clustering has no labels.''',
           'E': r'''Both kinds work with numerical and (encoded) categorical data.'''},
    tip=r'''The whole difference is one thing: are the true labels available for learning?''')

E[96] = dict(
    idea=r'''<strong>Clustering</strong> groups observations so that those in the same cluster are similar (close) and those in different clusters are dissimilar.''',
    steps=[
        r'''There are no labels; the algorithm only uses similarity/distance between records.''',
        r'''The output is a group (cluster) for each record.''',
    ],
    wrong={'B': r'''Predicting known labels is classification.''',
           'C': r'''That is correlation analysis.''',
           'D': r'''That is regression.''',
           'E': r'''That is PCA.'''},
    tip=r'''Clustering = similar together, different apart.''')

E[97] = dict(
    idea=r'''Hierarchical clustering can be <strong>agglomerative</strong> (bottom-up: start with single points, merge) or <strong>divisive</strong> (top-down: start with one cluster, split).''',
    steps=[
        r'''Agglomerative: n clusters of one point each → repeatedly merge the two closest → one cluster.''',
        r'''Divisive: one big cluster → repeatedly split → single points.''',
    ],
    wrong={'A': r'''Only divisive starts with one big cluster.''',
           'B': r'''K-means is a partitioning method, neither agglomerative nor divisive.''',
           'C': r'''Only agglomerative starts with single points.''',
           'D': r'''That describes divisive, not agglomerative.'''},
    tip=r'''Agglomerate = gather together (bottom-up). Divide = split (top-down).''')

# ---------------------------------------------------------------- 9.2 hierarchical clustering
E[98] = dict(
    idea=r'''Agglomerative clustering first merges the two points with the <strong>smallest distance</strong> in the matrix (ignoring the zero diagonal).''',
    steps=[
        r'''Off-diagonal distances: P1–P2 9, P1–P3 4, P1–P4 7, P1–P5 14, P2–P3 6, P2–P4 <strong>3</strong>, P2–P5 11, P3–P4 8, P3–P5 5, P4–P5 12.''',
        r'''The minimum is 3, for <strong>P2 and P4</strong>.''',
    ],
    wrong={'A': r'''11 is large.''',
           'B': r'''5 is the third smallest.''',
           'C': r'''14 is the largest distance; those two would merge last.''',
           'E': r'''4 is the second smallest; P1 and P3 merge next.'''},
    tip=r'''The first merge is the same for every linkage rule: the closest pair of points.''')

E[99] = dict(
    idea=r'''<strong>Complete (MAX) linkage</strong>: the distance between clusters is the <strong>largest</strong> distance between any point of one and any point of the other.''',
    steps=[
        r'''Pairs between {P1, P4} and {P3}: d(P1, P3) = 4, d(P4, P3) = 8.''',
        r'''Complete linkage takes the max: <strong>8</strong>.''',
    ],
    wrong={'A': r'''6 is d(P2, P3); P2 is not in these clusters.''',
           'C': r'''12 is d(P4, P5), which is irrelevant.''',
           'D': r'''4 is the minimum (single linkage).''',
           'E': r'''7 is d(P1, P4), a distance inside the same cluster.'''},
    tip=r'''List all cross-pairs, then take MAX (complete), MIN (single) or the average (average linkage).''')

E[100] = dict(
    idea=r'''<strong>Single (MIN) linkage</strong>: the distance between clusters is the <strong>smallest</strong> distance between a point of one and a point of the other.''',
    steps=[
        r'''Pairs between {P1, P3} and {P5}: d(P1, P5) = 14, d(P3, P5) = 5.''',
        r'''Single linkage takes the min: <strong>5</strong>.''',
    ],
    wrong={'A': r'''12 is d(P4, P5).''',
           'B': r'''4 is d(P1, P3), inside the same cluster.''',
           'D': r'''9.5 = (14 + 5)/2 is the average linkage.''',
           'E': r'''14 is the max (complete linkage).'''},
    tip=r'''Single = nearest neighbours; complete = farthest neighbours.''')

E[101] = dict(
    idea=r'''Cutting a dendrogram at a height draws a horizontal line there. The number of vertical lines it crosses = the number of clusters.''',
    steps=[
        r'''Merge heights in the figure: small merges below ~1.3, then a merge at ~6.9 (the P9/P8/P10 group with the P7/P5/P6 group) and the top merge at ~9.8.''',
        r'''A line at height 3 lies between 1.3 and 6.9, so it crosses <strong>3</strong> vertical lines.''',
        r'''Clusters: {P1, P2, P3, P4}, {P8, P9, P10}, {P5, P6, P7}, matching the three visible groups in the scatter plot.''',
    ],
    wrong={'A': r'''10 clusters would need a cut below the lowest merge (~0.45).''',
           'B': r'''4 clusters would need a cut between ~1.13 and ~1.25.''',
           'C': r'''2 clusters need a cut between 6.9 and 9.8.''',
           'D': r'''5 clusters would need a cut around 1.0–1.1.'''},
    tip=r'''Place a ruler at the height and count the crossings.''')

E[102] = dict(
    idea=r'''Cut at height 8: only the top merge (~9.8) is above the line, so there are 2 clusters, namely the two branches under the top merge.''',
    steps=[
        r'''Merges below 8 are all done, including the ~6.9 merge that joins {P8, P9, P10} with {P5, P6, P7}.''',
        r'''The top merge (~9.8) is not done.''',
        r'''Clusters: {P1, P2, P3, P4} and {P5, P6, P7, P8, P9, P10}.''',
    ],
    wrong={'A': r'''P1 and P3 are not separated from P2 and P4 at height 8.''',
           'B': r'''P5–P7 join P8–P10, not P1–P4.''',
           'D': r'''The wrong groups are joined.''',
           'E': r'''Three clusters appear only for cuts between ~1.3 and ~6.9 (Q101).'''},
    tip=r'''Read the leaves under each branch that the cut line crosses.''')

E[103] = dict(
    idea=r'''The first merge is the lowest horizontal bar in the dendrogram, i.e. the closest pair of points.''',
    steps=[
        r'''Lowest bar: P2–P4 at about 0.45 (they sit almost on top of each other in the scatter plot, at about (1.6, 1.4) and (2, 1.2)).''',
        r'''Next ones: P5–P6 ≈ 0.78, P8–P10 ≈ 0.8, P1–P3 ≈ 1.0 …''',
    ],
    wrong={'A': r'''P1–P3 merge at ~1.0, later.''',
           'B': r'''P9 joins P8–P10 at ~1.25.''',
           'C': r'''P8–P10 merge at ~0.8, after P2–P4.''',
           'E': r'''P5–P6 merge at ~0.78, after P2–P4.'''},
    tip=r'''Lowest bar = first merge = smallest distance.''')

E[104] = dict(
    idea=r'''Dendrograms in the course are drawn with SciPy: <code>scipy.cluster.hierarchy</code> (imported as <code>shc</code>). <code>shc.linkage</code> computes the merges and <code>shc.dendrogram</code> draws them.''',
    steps=[
        r'''<code>shc.linkage(df, method='complete')</code> runs agglomerative clustering with complete linkage and returns the merge history.''',
        r'''<code>shc.dendrogram(…)</code> plots that history as a tree.''',
    ],
    wrong={'A': ('seaborn option', r'''seaborn has no <code>dendrogram</code> function (only clustermap uses one internally).'''),
           'C': ('sklearn.cluster import shc option', r'''sklearn.cluster has no <code>shc</code> module; the alias belongs to SciPy.'''),
           'D': ('AgglomerativeClustering option', r'''This fits cluster labels but does not draw a dendrogram.'''),
           'E': ('plt.dendrogram option', r'''matplotlib has no <code>dendrogram</code> function.''')},
    tip=r'''Dendrogram → SciPy (shc.linkage + shc.dendrogram). Labels → sklearn AgglomerativeClustering.''')

E[105] = dict(
    idea=r'''<code>method='complete'</code> means complete (MAX) linkage: the cluster distance is the <strong>maximum</strong> pairwise distance between their points.''',
    steps=[
        r'''For each pair (point in A, point in B) compute the distance.''',
        r'''Complete linkage takes the largest one.''',
    ],
    wrong={'B': r'''Distance between centroids is the centroid linkage.''',
           'C': r'''Cluster size is not a distance.''',
           'D': r'''The minimum is single linkage.''',
           'E': r'''Correlation is not used.'''},
    tip=r'''single = min, complete = max, average = mean, centroid = centre-to-centre, ward = variance increase.''')

E[106] = dict(
    idea=r'''A dendrogram shows the merge history: leaves are records, the join height is the cluster distance, and it can be built for data with any number of columns.''',
    steps=[
        r'''Distances (e.g. Euclidean) can be computed in any number of dimensions.''',
        r'''So "a dendrogram can be drawn only for data with two input columns" is <strong>not true</strong>. The 2-D examples are just easy to plot.''',
    ],
    wrong={'A': r'''True: the join height is the linkage distance.''',
           'B': r'''True: a lower cut crosses at least as many branches.''',
           'D': r'''True: agglomerative builds from single records up to one cluster.''',
           'E': r'''True: each leaf is one record.'''},
    tip=r'''"NOT true" questions: check each statement and pick the one that fails.''')

E[107] = dict(
    idea=r'''Match the dendrogram's groups with the visible groups in the scatter plot: points close together must be under the same low branches.''',
    steps=[
        r'''Scatter groups: {P1, P2, P3} bottom-left, {P7, P8} bottom-right, {P4, P5, P6} top-middle.''',
        r'''All four dendrograms have the shape [3 leaves] | [2 leaves] [3 leaves], with the 2-leaf group and the right 3-leaf group joining at ~6.5.''',
        r'''Dendrogram-3: P1 P2 P3 | P7 P8 | P5 P4 P6 → matches every group. ✓''',
        r'''It also matches the distances: {P7, P8} (around x = 10) is closer to {P4, P5, P6} than {P1, P2, P3} is, so they merge first at ~6.5.''',
    ],
    wrong={'B': r'''Dendrogram-1 groups P4 with P1, P2 and P3 with P5, P6, which contradicts the plot.''',
           'C': r'''Dendrogram-4 puts P8 with P1, P3 and P2 with P7.''',
           'D': r'''Dendrogram-2 pairs P6 with P8 and P7 with P4, P5.''',
           'E': r'''Dendrogram-3 matches.'''},
    tip=r'''Write the scatter-plot groups first, then eliminate any dendrogram that mixes them.''')

E[108] = dict(
    idea=r'''K should match the number of clearly separated groups in the data.''',
    steps=[
        r'''The scatter plot shows three well-separated clouds: bottom-left (P1–P3), top-middle (P4–P6) and bottom-right (P7, P8).''',
        r'''The dendrogram agrees: a long vertical gap between ~2 and ~6.5 means 3 clusters are stable.''',
        r'''So K = 3.''',
    ],
    wrong={'A': r'''K = 2 would merge two separate groups.''',
           'C': r'''K = 4 would split a tight group.''',
           'D': r'''K = 8 makes each point its own cluster.''',
           'E': r'''K = 1 is no clustering.'''},
    tip=r'''Longest vertical stretch in the dendrogram = most natural number of clusters.''')

# ---------------------------------------------------------------- 9.3 K-means
E[109] = dict(
    idea=r'''<code>km.labels_</code> stores one cluster number per training record, so it is a 1-D array of length n_records.''',
    steps=[
        r'''60 records → 60 labels, each in {0, 1, 2}.''',
        r'''Shape: <strong>(60,)</strong>.''',
    ],
    wrong={'A': r'''There is no 60 × 3 matrix of labels.''',
           'B': r'''(60, 2) is the shape of the data.''',
           'C': r'''(3,) would be one value per cluster; the centres are <code>cluster_centers_</code> with shape (3, 2).''',
           'D': r'''(2,) has no meaning here.'''},
    tip=r'''labels_ → (n_records,). cluster_centers_ → (K, n_columns).''')

E[110] = dict(
    idea=r'''One K-means iteration: (1) assign each point to its nearest centroid, (2) recompute each centroid as the mean of its points.''',
    steps=[
        r'''Distances to $c_1 = 2$ and $c_2 = 10$: 1 → (1, 9) → $c_1$; 2 → (0, 8) → $c_1$; 4 → (2, 6) → $c_1$; 7 → (5, 3) → $c_2$; 10 → (8, 0) → $c_2$; 12 → (10, 2) → $c_2$.''',
        r'''Cluster 1 = {1, 2, 4} → mean = 7/3 = 2.33.''',
        r'''Cluster 2 = {7, 10, 12} → mean = 29/3 = 9.67.''',
    ],
    wrong={'A': r'''Those are the starting centroids; they move after the update.''',
           'B': r'''Puts 7 with $c_1$ (it is closer to 10: |7 − 10| = 3 &lt; 5).''',
           'C': r'''$c_2 = 11$ is the mean of only {10, 12}, so 7 is left out.''',
           'E': r'''Not consistent with any nearest-centroid assignment.'''},
    tip=r'''Watch the borderline point (here 7): compute both distances explicitly.''')

E[111] = dict(
    idea=r'''K-means is unsupervised. It needs the inputs, K, initial centres and a distance, but <strong>never the true labels</strong>.''',
    steps=[
        r'''Inputs: what is clustered. K: how many clusters. Initial centres: where to start. Distance: how to assign.''',
        r'''True labels are not used (they would only be used afterwards for external validation).''',
    ],
    wrong={'A': r'''Needed: the data to cluster.''',
           'C': r'''Needed: the algorithm starts from initial centres (random or k-means++).''',
           'D': r'''Needed: assignment uses a distance (Euclidean).''',
           'E': r'''Needed: K must be chosen.'''},
    tip=r'''Any option mentioning true labels or classes is not part of an unsupervised algorithm.''')

E[112] = dict(
    idea=r'''K-means uses Euclidean distance, so a column with a huge range (income) <strong>dominates</strong> the distance. Standardizing puts the columns on the same scale.''',
    steps=[
        r'''An income difference of 10,000 SAR is far bigger numerically than an age difference of 50 years.''',
        r'''The distance is essentially the income difference, so age barely matters.''',
        r'''Standardizing (z-scores) gives each column mean 0 and standard deviation 1, so both influence the clusters.''',
    ],
    wrong={'A': r'''Scaling does not add labels.''',
           'B': r'''K-means works with any values.''',
           'C': r'''Standardizing rescales; outliers remain.''',
           'D': r'''K is still chosen by you.'''},
    tip=r'''Distance-based methods (K-means, hierarchical, KNN) and PCA all need scaling for different units.''')

E[113] = dict(
    idea=r'''<code>KMeans</code> learns centroids, so it can <code>predict()</code> the nearest centroid for new records. <code>AgglomerativeClustering</code> only labels the training records (no predict).''',
    steps=[
        r'''KMeans: <code>cluster_centers_</code>, <code>labels_</code>, <code>predict(new)</code>.''',
        r'''AgglomerativeClustering: <code>labels_</code> (and <code>fit_predict</code>), but no <code>predict</code> for unseen records.''',
    ],
    wrong={'B': r'''KMeans is unsupervised; <code>fit(X)</code> takes no labels.''',
           'C': r'''AgglomerativeClustering has no <code>cluster_centers_</code>.''',
           'D': r'''Only KMeans has <code>predict</code>.''',
           'E': r'''Both store <code>labels_</code>.'''},
    tip=r'''Centroids → can predict new points; merge history → cannot.''')

# ---------------------------------------------------------------- 9.4 validation
E[114] = dict(
    idea=r'''The <strong>Silhouette Index</strong> compares each point's distance to its own cluster with its distance to the nearest other cluster. It ranges from −1 to 1, and <strong>higher is better</strong>.''',
    steps=[
        r'''For a point: $s = (b - a)/\max(a, b)$, where $a$ is the mean distance to its own cluster and $b$ the mean distance to the nearest other cluster.''',
        r'''$s \approx 1$: well clustered. $s \approx 0$: on a border. $s < 0$: probably in the wrong cluster.''',
        r'''SI is internal: no true labels are needed, and it works with any clustering method.''',
    ],
    wrong={'A': r'''It works for any clustering (K-means, hierarchical …).''',
           'B': r'''The range is −1 to 1, and values close to 0 are bad.''',
           'D': r'''The best value is 1.''',
           'E': r'''SI is internal; it does not use labels.'''},
    tip=r'''SI: maximize. DBI: minimize. ARI/NMI: maximize, but need labels.''')

E[115] = dict(
    idea=r'''The <strong>Davies–Bouldin index</strong> measures the average similarity between each cluster and its most similar one (spread ÷ separation). <strong>Lower is better</strong>, and 0 is the ideal.''',
    steps=[
        r'''Compact clusters (small spread) that are far apart (large separation) give small ratios.''',
        r'''The best possible value is 0.''',
    ],
    wrong={'A': r'''0.5 is a value, not the best one.''',
           'B': r'''+∞ would be the worst.''',
           'C': r'''DBI is never negative.''',
           'E': r'''1 is not special for DBI.'''},
    tip=r'''DBI is the only common index where lower = better.''')

E[116] = dict(
    idea=r'''<strong>External</strong> indices compare the clusters with the true labels: <strong>ARI</strong> (Adjusted Rand Index) and <strong>NMI</strong> (Normalized Mutual Information). <strong>Internal</strong> indices use only the data: SI and DBI.''',
    steps=[
        r'''ARI and NMI both take (true labels, cluster labels).''',
        r'''SI and DBI take (data, cluster labels).''',
    ],
    wrong={'A': r'''Both internal.''',
           'B': r'''SI is internal.''',
           'C': r'''DBI is internal.''',
           'D': r'''SI is internal.'''},
    tip=r'''If the sklearn function's first argument is the true labels → external.''')

E[117] = dict(
    idea=r'''An external measure needs <code>(true labels, predicted cluster labels)</code>. <code>adjusted_rand_score(labels_true, labels_pred)</code> is one.''',
    steps=[
        r'''True labels: <code>df['Labels']</code>. Cluster labels: <code>kmeans.labels_</code>.''',
        r'''<code>metrics.adjusted_rand_score(df['Labels'], kmeans.labels_)</code> is the correct call.''',
    ],
    wrong={'A': r'''DBI is internal (data + labels_), not external.''',
           'B': r'''NMI is external, but this call is missing the true labels (needs two label arrays).''',
           'C': r'''Silhouette is internal.''',
           'E': r'''Passes the data X instead of the cluster labels.'''},
    tip=r'''External: (labels_true, labels_pred). Internal: (X, labels_pred).''')

E[118] = dict(
    idea=r'''For the Silhouette Index pick the K with the <strong>highest</strong> SI.''',
    steps=[
        r'''Red curve (SI): 0.81 at K = 2, then it falls (0.73, 0.67, 0.58 …).''',
        r'''Maximum at <strong>K = 2</strong>.''',
    ],
    wrong={'A': r'''K = 4 is where ARI and NMI peak, not SI.''',
           'B': r'''SI is low at K = 7.''',
           'D': r'''SI at K = 3 (0.73) is below K = 2.''',
           'E': r'''SI at K = 10 is near its lowest.'''},
    tip=r'''Identify the curve by its marker/colour in the legend before reading.''')

E[119] = dict(
    idea=r'''For the Adjusted Rand Index pick the K with the <strong>highest</strong> ARI (best agreement with the true labels).''',
    steps=[
        r'''Green triangles (ARI): 0.50 at K = 2, 0.71 at K = 3, <strong>1.0 at K = 4</strong>, then decreasing.''',
        r'''Best K = 4. ARI = 1 means perfect agreement with the true labels.''',
    ],
    wrong={'B': r'''K = 5 is lower (≈0.91).''',
           'C': r'''K = 7 is lower (≈0.73).''',
           'D': r'''K = 2 is ARI's lowest point (0.50), although it is the best for SI/DBI.''',
           'E': r'''K = 9 is low (≈0.57).'''},
    tip=r'''ARI = 1 → the clusters exactly reproduce the true classes.''')

E[120] = dict(
    idea=r'''Read each index with its own direction: SI ↑ best, DBI ↓ best, ARI ↑ best, NMI ↑ best. Then compare the suggested K values.''',
    steps=[
        r'''SI is highest at K = 2. DBI is <strong>lowest</strong> at K = 2 (≈0.30). So the internal indices agree on K = 2.''',
        r'''ARI and NMI are both highest (1.0) at K = 4. So the external indices agree on K = 4.''',
        r'''Internal (2) ≠ external (4): that is exactly the statement that is true.''',
    ],
    wrong={'A': r'''ARI and NMI need the true labels; they cannot be computed without them.''',
           'C': r'''SI and DBI both prefer K = 2, not 4.''',
           'D': r'''DBI is minimized; K = 9 is its <em>worst</em> value.''',
           'E': r'''SI is maximized, and it is highest at K = 2.'''},
    tip=r'''A common trap is reading DBI's peak as "best". DBI wants the minimum.''')
