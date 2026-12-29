# pages.py <pdf> <pages.json> [final.pdf]: page number of every question and answer
import pymupdf,json,sys
d=pymupdf.open(sys.argv[1]);json.dump({k:v['page']+1 for k,v in d.resolve_names().items() if k[:2] in('q-','a-')},open(sys.argv[2],'w'),sort_keys=True)
if len(sys.argv)>3:d.set_metadata({'title':'DipIFR Question Book'});d.save(sys.argv[3],garbage=3,deflate=True)
