# 產生 ../index.html：沿用 e3.js、parts3.js、machine3.js（不修改原檔，只在組合時換掉幾個地方）
rd=lambda p:open(p,encoding='utf-8').read()
def sub(s,a,b):
    assert s.count(a)==1,(s.count(a),a)
    return s.replace(a,b)
e=sub(rd('e3.js'),'persp(fov,w/h,.1,120)','persp(fov,w/h,.5,700)')
m=rd('machine3.js').split('/* ===== 近看 3D 場景')[0]
m=sub(m,'const g=make(cv,','const g=stub3(cv,')
m=sub(m,"st.push(B(110,.1,110,'#2b3238',[0,GD-.05,0],.8));",'')
m=sub(m,'return{draw,orb,','return{root,front:root.k[3],rear,rbk,board,BD,HF,HR,draw,orb,')
open('../index.html','w',encoding='utf-8').write(rd('line_template.html').replace('__E3__',e+rd('parts3.js')+m+rd('line3.js')))
print('ok')
