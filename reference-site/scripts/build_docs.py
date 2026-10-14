"""Refresh the curated, offline API reference from public upstream documentation."""
import concurrent.futures, datetime, hashlib, json, pathlib, re, urllib.request
from urllib.parse import urljoin, urldefrag
from bs4 import BeautifulSoup
ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG = {
 'NumPy': ('https://numpy.org/doc/2.4/', 'reference/generated/', ['numpy.array','numpy.asarray','numpy.reshape','numpy.where','numpy.argsort','numpy.argmax','numpy.argmin','numpy.mean','numpy.std','numpy.zeros','numpy.sqrt','numpy.column_stack','numpy.concatenate','numpy.ndarray.astype'], 'https://raw.githubusercontent.com/numpy/numpy/main/LICENSE.txt'),
 'pandas': ('https://pandas.pydata.org/pandas-docs/version/2.3.3/', 'reference/api/', ['pandas.read_csv','pandas.get_dummies','pandas.concat','pandas.DataFrame','pandas.DataFrame.loc','pandas.DataFrame.iloc','pandas.DataFrame.copy','pandas.DataFrame.head','pandas.DataFrame.groupby','pandas.DataFrame.merge','pandas.DataFrame.sort_values','pandas.DataFrame.assign','pandas.DataFrame.reindex','pandas.DataFrame.to_numpy','pandas.Series.map','pandas.Series.astype','pandas.Series.value_counts','pandas.Series.where','pandas.Series.fillna','pandas.Series.idxmax'], 'https://raw.githubusercontent.com/pandas-dev/pandas/main/LICENSE'),
 'SciPy': ('https://docs.scipy.org/doc/scipy-1.18.0/', 'reference/generated/', ['scipy.stats.sem','scipy.stats.pearsonr','scipy.linalg.lstsq'], 'https://raw.githubusercontent.com/scipy/scipy/main/LICENSE.txt'),
 'Matplotlib': ('https://matplotlib.org/3.11.2/', 'api/_as_gen/', ['matplotlib.pyplot.subplots','matplotlib.pyplot.plot','matplotlib.pyplot.scatter','matplotlib.pyplot.show'], 'https://raw.githubusercontent.com/matplotlib/matplotlib/main/LICENSE/LICENSE'),
 'scikit-learn': ('https://scikit-learn.org/1.9/', 'modules/generated/', ['sklearn.model_selection.train_test_split','sklearn.model_selection.TimeSeriesSplit','sklearn.model_selection.KFold','sklearn.model_selection.GroupKFold','sklearn.model_selection.cross_val_score','sklearn.linear_model.LinearRegression','sklearn.linear_model.Ridge','sklearn.linear_model.Lasso','sklearn.metrics.r2_score','sklearn.metrics.mean_squared_error','sklearn.metrics.roc_curve','sklearn.metrics.confusion_matrix','sklearn.preprocessing.StandardScaler'], 'https://raw.githubusercontent.com/scikit-learn/scikit-learn/main/COPYING'),
 'PyTorch': ('https://docs.pytorch.org/docs/2.9/', 'generated/', ['torch.nn.Module','torch.nn.Linear','torch.optim.Adam','torch.utils.data.DataLoader'], 'https://raw.githubusercontent.com/pytorch/pytorch/main/LICENSE'),
}
def get(url):
    req = urllib.request.Request(url, headers={'User-Agent':'PersonalStudyReference/1.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.url

def download(item):
    lib, base, prefix, name = item
    path = 'data.html' if name == 'torch.utils.data.DataLoader' else prefix + name + '.html'
    raw, url = get(base + path)
    soup = BeautifulSoup(raw, 'html.parser')
    # DataLoader lives in a larger page; keep just its API entry.
    if name == 'torch.utils.data.DataLoader':
        node = soup.find(id=name)
        main = node.find_parent('dl') if node else None
    else:
        main = soup.select_one('article.bd-article') or soup.select_one('div[role="main"]') or soup.select_one('main')
    if not main: raise ValueError('No API content: ' + name)
    for tag in main.select('script,style,iframe,form,button,svg,img,.headerlink,.viewcode-link,.sphx-glr-thumbcontainer'):
        tag.decompose()
    for tag in main.find_all(True):
        attrs = {}
        for key in ('id','class','colspan','rowspan','title'):
            if tag.has_attr(key): attrs[key] = tag[key]
        if tag.name == 'a' and tag.get('href'):
            attrs['data-source-href'] = urljoin(url, tag['href'])
        tag.attrs = attrs
    description = ''
    for p in main.find_all('p'):
        candidate = p.get_text(' ', strip=True)
        if len(candidate) > 25:
            description = candidate[:240]; break
    title = soup.title.get_text(' ', strip=True) if soup.title else name
    result = {'id':name,'library':lib,'title':name,'description':description,'source':url,'sourceTitle':title,'sha256':hashlib.sha256(raw).hexdigest(),'html':str(main)}
    print('Fetched', name, flush=True)
    return result

def build():
    items = [(lib,base,prefix,name) for lib,(base,prefix,names,license_url) in CATALOG.items() for name in names]
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        docs = list(pool.map(download, items))
    urls = {urldefrag(d['source'])[0]:d['id'] for d in docs}
    for d in docs:
        soup = BeautifulSoup(d['html'], 'html.parser')
        for a in soup.select('a[data-source-href]'):
            dest, frag = urldefrag(a['data-source-href']); del a['data-source-href']
            if dest == urldefrag(d['source'])[0]:
                a['href'] = '#doc/' + d['id'] + ('/' + frag if frag else '')
            elif dest in urls:
                a['href'] = '#doc/' + urls[dest] + ('/' + frag if frag else '')
            else:
                a.name = 'span'; a['title'] = 'Not included in this offline edition'
        d['html'] = str(soup)
    licenses = []
    (ROOT/'vendor').mkdir(exist_ok=True)
    for lib,(_,_,_,url) in CATALOG.items():
        raw, final = get(url)
        filename = lib.lower().replace('-','_') + '-LICENSE.txt'
        (ROOT/'vendor'/filename).write_bytes(raw)
        licenses.append({'library':lib,'file':'vendor/'+filename,'source':final})
    payload = {'builtAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'docs':docs,'licenses':licenses}
    (ROOT/'docs.js').write_text('window.REFERENCE_DATA = '+json.dumps(payload,ensure_ascii=False)+';\n')
    manifest = {'builtAt':payload['builtAt'],'count':len(docs),'pages':[{k:v for k,v in d.items() if k!='html'} for d in docs], 'licenses':licenses}
    (ROOT/'provenance.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    print('Built',len(docs),'offline pages.')
if __name__ == '__main__': build()
