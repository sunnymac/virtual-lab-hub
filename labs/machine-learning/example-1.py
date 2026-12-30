import numpy as np
import pandas as pd
from scipy import stats
values = [2,4,6,8,10]
summary = {"count": len(values), "mean": np.mean(values)}
a = np.array(values, dtype=float)
df = pd.DataFrame({"value": a, "scaled": a * 2})
print(summary)
print(df)
print("Median:", np.median(a), "SD:", a.std())
print("Z scores:", stats.zscore(a) if a.std() else "undefined")
