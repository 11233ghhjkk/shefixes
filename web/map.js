(async()=>{
const atlasIndex={"北京":[587.8,254.6,11],"天津":[598.8,266.1,12],"石家庄":[567.8,287.3,13],"唐山":[609.7,256.3,13],"秦皇岛":[625.9,249.0,13],"邯郸":[569.9,310.6,13],"邢台":[569.4,303.2,13],"保定":[578.5,272.7,13],"张家口":[568.0,241.9,13],"承德":[604.0,235.0,13],"沧州":[596.4,279.8,13],"廊坊":[592.1,260.4,13],"衡水":[582.7,290.9,13],"太原":[543.9,292.4,14],"大同":[550.1,255.3,14],"阳泉":[556.7,291.3,14],"长治":[553.1,319.0,14],"晋城":[550.7,330.6,14],"朔州":[540.6,268.5,14],"晋中":[546.4,294.9,14],"运城":[527.5,340.0,14],"忻州":[545.4,283.1,14],"临汾":[533.0,322.3,14],"吕梁":[526.6,299.1,14],"呼和浩特":[529.7,245.0,15],"包头":[508.0,248.8,15],"乌海":[472.2,266.1,15],"赤峰":[613.0,212.4,15],"通辽":[647.5,184.9,15],"鄂尔多斯":[510.5,262.5,15],"呼伦贝尔":[605.8,100.4,15],"巴彦淖尔":[478.9,248.3,15],"乌兰察布":[546.7,240.2,15],"兴安盟":[638.6,146.1,15],"锡林郭勒盟":[576.7,189.7,15],"阿拉善盟":[458.7,279.8,15],"沈阳":[666.2,211.6,21],"大连":[653.0,261.7,21],"鞍山":[663.2,223.5,21],"抚顺":[671.7,209.2,21],"本溪":[671.7,218.8,21],"丹东":[682.5,236.2,21],"锦州":[641.3,227.1,21],"营口":[655.5,232.2,21],"阜新":[644.9,211.8,21],"辽阳":[664.9,220.5,21],"盘锦":[652.3,225.2,21],"铁岭":[669.5,202.7,21],"朝阳":[632.1,221.1,21],"葫芦岛":[639.0,233.5,21],"长春":[681.2,174.0,22],"吉林":[695.1,171.7,22],"四平":[672.8,187.5,22],"辽源":[682.4,190.0,22],"通化":[695.5,206.9,22],"白山":[700.4,202.2,22],"松原":[671.7,155.6,22],"白城":[648.3,151.8,22],"延边朝鲜族自治州":[731.9,178.7,22],"哈尔滨":[689.5,141.2,23],"齐齐哈尔":[655.3,122.3,23],"鸡西":[738.3,136.9,23],"鹤岗":[722.5,107.2,23],"双鸭山":[734.6,115.5,23],"大庆":[670.1,131.7,23],"伊春":[706.4,104.8,23],"佳木斯":[725.5,115.1,23],"七台河":[736.8,129.4,23],"牡丹江":[726.4,152.0,23],"黑河":[682.6,69.2,23],"绥化":[690.2,126.6,23],"大兴安岭地区":[647.8,43.2,23],"上海":[671.9,385.8,31],"南京":[633.9,378.3,32],"无锡":[655.5,382.8,32],"徐州":[608.5,345.1,32],"常州":[650.3,380.3,32],"苏州":[660.4,386.6,32],"南通":[661.8,374.5,32],"连云港":[633.5,336.2,32],"淮安":[633.7,352.7,32],"盐城":[648.8,354.1,32],"扬州":[641.8,371.4,32],"镇江":[642.7,374.4,32],"泰州":[648.1,368.9,32],"宿迁":[623.2,348.1,32],"杭州":[656.6,403.8,33],"宁波":[676.7,407.5,33],"温州":[669.5,439.4,33],"嘉兴":[663.5,394.9,33],"湖州":[654.6,394.6,33],"绍兴":[663.2,407.6,33],"金华":[652.7,424.1,33],"衢州":[642.4,428.0,33],"舟山":[683.8,403.8,33],"台州":[678.3,427.1,33],"丽水":[658.0,433.8,33],"合肥":[614.5,383.8,34],"芜湖":[630.3,390.5,34],"蚌埠":[613.5,366.2,34],"淮南":[609.5,371.5,34],"马鞍山":[631.3,384.4,34],"淮北":[604.0,350.4,34],"铜陵":[623.6,397.9,34],"安庆":[614.1,406.1,34],"黄山":[633.0,416.7,34],"滁州":[627.4,374.9,34],"阜阳":[593.2,369.3,34],"宿州":[607.1,355.6,34],"六安":[604.4,386.8,34],"亳州":[591.0,353.6,34],"池州":[619.8,402.9,34],"宣城":[636.3,396.0,34],"福州":[655.0,473.0,35],"厦门":[641.0,500.8,35],"莆田":[652.2,483.9,35],"三明":[630.8,473.2,35],"泉州":[647.3,493.0,35],"漳州":[634.8,501.2,35],"南平":[637.7,466.3,35],"龙岩":[624.5,493.0,35],"宁德":[656.8,463.2,35],"南昌":[601.7,437.4,36],"景德镇":[618.8,425.4,36],"萍乡":[574.9,457.3,36],"九江":[601.2,420.6,36],"新余":[589.8,452.8,36],"鹰潭":[618.4,442.7,36],"赣州":[593.0,484.3,36],"吉安":[591.7,464.0,36],"宜春":[582.2,453.6,36],"抚州":[609.4,447.9,36],"上饶":[631.0,437.7,36],"济南":[601.3,306.3,37],"青岛":[644.8,309.9,37],"淄博":[614.2,302.3,37],"枣庄":[612.1,334.8,37],"东营":[620.5,291.2,37],"烟台":[654.0,284.3,37],"潍坊":[627.7,302.1,37],"济宁":[598.5,327.3,37],"泰安":[603.9,313.8,37],"威海":[663.0,283.3,37],"日照":[635.1,322.2,37],"临沂":[621.5,330.2,37],"德州":[591.2,294.6,37],"聊城":[588.9,311.2,37],"滨州":[612.6,293.1,37],"菏泽":[584.6,331.6,37],"郑州":[562.1,341.8,41],"开封":[570.8,340.4,41],"洛阳":[546.4,344.6,41],"平顶山":[558.9,358.9,41],"安阳":[568.9,319.1,41],"鹤壁":[568.8,324.9,41],"新乡":[564.2,332.7,41],"焦作":[556.0,334.4,41],"濮阳":[578.2,323.7,41],"许昌":[565.3,353.6,41],"漯河":[568.6,360.6,41],"三门峡":[530.2,343.9,41],"南阳":[549.8,371.6,41],"商丘":[588.3,344.5,41],"信阳":[571.4,384.2,41],"周口":[576.6,359.1,41],"驻马店":[569.4,370.3,41],"济源":[547.8,337.5,41],"武汉":[576.7,408.9,42],"黄石":[587.8,413.7,42],"十堰":[527.0,378.9,42],"宜昌":[535.6,410.2,42],"襄阳":[545.7,387.6,42],"鄂州":[585.0,411.1,42],"荆门":[547.7,403.9,42],"孝感":[571.1,403.8,42],"荆州":[549.0,415.4,42],"黄冈":[584.8,410.3,42],"咸宁":[578.2,421.0,42],"随州":[562.6,391.6,42],"恩施土家族苗族自治州":[511.4,418.3,42],"仙桃":[565.5,413.4,42],"潜江":[557.8,413.2,42],"天门":[561.2,409.1,42],"神农架林区":[526.3,393.7,42],"长沙":[561.9,449.1,43],"株洲":[564.7,454.7,43],"湘潭":[561.8,455.0,43],"衡阳":[558.3,470.4,43],"邵阳":[541.7,466.1,43],"岳阳":[562.4,429.9,43],"常德":[542.9,436.7,43],"张家界":[526.0,436.4,43],"益阳":[552.7,443.7,43],"郴州":[565.7,487.7,43],"永州":[544.6,478.9,43],"怀化":[520.4,462.2,43],"娄底":[548.8,457.6,43],"湘西土家族苗族自治州":[516.4,450.1,43],"广州":[572.9,530.1,44],"韶关":[575.1,502.9,44],"深圳":[585.2,538.1,44],"珠海":[578.1,543.9,44],"汕头":[623.1,521.0,44],"佛山":[570.7,531.7,44],"江门":[570.8,538.7,44],"湛江":[531.2,562.4,44],"茂名":[539.3,555.8,44],"肇庆":[561.0,532.1,44],"惠州":[589.7,529.2,44],"梅州":[612.7,507.2,44],"汕尾":[604.3,532.7,44],"河源":[592.9,518.2,44],"阳江":[554.9,551.6,44],"清远":[568.7,521.4,44],"东莞":[579.9,530.7,44],"中山":[575.2,539.5,44],"潮州":[621.4,516.5,44],"揭阳":[617.6,518.8,44],"云浮":[554.8,534.5,44],"南宁":[499.5,539.1,45],"柳州":[514.7,514.7,45],"桂林":[526.8,498.6,45],"梧州":[543.1,526.6,45],"北海":[512.3,560.1,45],"防城港":[500.5,558.3,45],"钦州":[504.5,552.6,45],"贵港":[518.4,534.0,45],"玉林":[526.9,541.0,45],"百色":[473.8,522.6,45],"贺州":[545.9,511.3,45],"河池":[494.7,509.3,45],"来宾":[512.4,524.1,45],"崇左":[485.2,546.2,45],"海口":[531.8,582.0,46],"三亚":[520.4,610.7,46],"三沙":[566.4,630.1,46],"儋州":[520.6,590.7,46],"五指山":[520.2,602.4,46],"琼海":[534.6,594.3,46],"文昌":[538.7,588.3,46],"万宁":[533.7,601.4,46],"东方":[506.6,597.8,46],"定安县":[532.4,587.5,46],"屯昌县":[528.8,592.7,46],"澄迈县":[527.1,586.9,46],"临高县":[522.0,584.5,46],"白沙黎族自治县":[518.9,595.4,46],"昌江黎族自治县":[512.7,595.1,46],"乐东黎族自治县":[514.9,603.1,46],"陵水黎族自治县":[528.5,606.2,46],"保亭黎族苗族自治县":[523.2,604.4,46],"琼中黎族苗族自治县":[525.0,598.1,46],"重庆":[470.8,431.7,50],"成都":[437.2,413.5,51],"自贡":[446.9,434.8,51],"攀枝花":[403.1,478.9,51],"泸州":[456.2,442.3,51],"德阳":[441.8,405.9,51],"绵阳":[446.5,400.5,51],"广元":[461.1,384.6,51],"遂宁":[457.8,415.9,51],"内江":[450.9,431.0,51],"乐山":[432.9,431.0,51],"南充":[464.7,411.3,51],"眉山":[434.0,423.4,51],"宜宾":[444.9,444.4,51],"广安":[472.3,416.7,51],"达州":[483.9,404.2,51],"雅安":[422.5,424.2,51],"巴中":[473.6,393.8,51],"资阳":[445.1,422.3,51],"阿坝藏族羌族自治州":[412.7,392.8,51],"甘孜藏族自治州":[408.3,422.8,51],"凉山彝族自治州":[411.4,458.0,51],"贵阳":[474.5,479.5,52],"六盘水":[447.8,479.6,52],"遵义":[477.3,461.2,52],"安顺":[463.4,485.0,52],"毕节":[454.0,468.0,52],"铜仁":[509.1,460.0,52],"黔西南布依族苗族自治州":[448.5,503.7,52],"黔东南苗族侗族自治州":[492.6,479.0,52],"黔南布依族苗族自治州":[486.1,484.4,52],"昆明":[416.7,504.1,53],"曲靖":[432.6,496.9,53],"玉溪":[414.0,515.1,53],"保山":[365.3,500.8,53],"昭通":[431.8,467.3,53],"丽江":[382.1,473.3,53],"普洱":[390.0,539.4,53],"临沧":[377.6,521.2,53],"楚雄彝族自治州":[399.8,503.6,53],"红河哈尼族彝族自治州":[426.1,531.1,53],"文山壮族苗族自治州":[438.8,531.2,53],"西双版纳傣族自治州":[386.8,551.7,53],"大理白族自治州":[381.0,494.0,53],"德宏傣族景颇族自治州":[356.0,511.1,53],"怒江傈僳族自治州":[361.5,488.7,53],"迪庆藏族自治州":[375.4,457.5,53],"拉萨":[259.3,416.5,54],"日喀则":[227.6,418.1,54],"昌都":[344.1,401.6,54],"林芝":[303.5,422.0,54],"山南":[267.1,424.5,54],"那曲":[275.8,388.9,54],"阿里地区":[121.7,342.2,54],"西安":[501.5,353.8,61],"铜川":[501.4,343.1,61],"宝鸡":[477.9,352.7,61],"咸阳":[498.3,352.7,61],"渭南":[508.5,349.6,61],"延安":[506.8,315.3,61],"汉中":[476.8,373.9,61],"榆林":[508.7,287.5,61],"安康":[503.6,379.4,61],"商洛":[514.7,359.6,61],"兰州":[435.0,325.4,62],"嘉峪关":[368.5,261.7,62],"金昌":[415.3,284.8,62],"白银":[439.5,317.4,62],"天水":[459.4,349.6,62],"武威":[420.6,294.5,62],"张掖":[394.3,277.1,62],"平凉":[471.6,333.7,62],"酒泉":[371.3,262.6,62],"庆阳":[483.8,330.3,62],"定西":[445.2,333.3,62],"陇南":[449.1,369.1,62],"临夏回族自治州":[427.1,332.7,62],"甘南藏族自治州":[423.0,342.7,62],"西宁":[409.3,315.5,63],"海东":[413.3,317.6,63],"海北藏族自治州":[398.4,309.6,63],"黄南藏族自治州":[411.8,333.7,63],"海南藏族自治州":[394.4,320.6,63],"果洛藏族自治州":[388.2,349.9,63],"玉树藏族自治州":[344.3,371.1,63],"海西蒙古族藏族自治州":[354.5,300.2,63],"银川":[465.8,285.9,64],"石嘴山":[466.9,277.0,64],"吴忠":[464.9,293.8,64],"固原":[466.4,326.2,64],"中卫":[452.4,301.6,64],"乌鲁木齐":[251.6,181.8,65],"克拉玛依":[226.6,147.3,65],"吐鲁番":[267.1,198.4,65],"哈密":[316.7,207.1,65],"昌吉回族自治州":[248.7,177.6,65],"博尔塔拉蒙古自治州":[193.4,151.5,65],"巴音郭楞蒙古自治州":[228.8,211.1,65],"阿克苏地区":[158.6,205.4,65],"克孜勒苏柯尔克孜自治州":[104.9,215.2,65],"喀什地区":[101.6,218.4,65],"和田地区":[138.2,268.6,65],"伊犁哈萨克自治州":[181.4,164.9,65],"塔城地区":[210.0,124.8,65],"阿勒泰地区":[268.5,118.4,65],"石河子":[235.4,170.4,65],"阿拉尔":[168.0,218.3,65],"图木舒克":[139.5,222.4,65],"五家渠":[251.6,175.7,65],"北屯":[263.8,125.6,65],"铁门关":[221.5,208.7,65],"双河":[196.3,153.2,65],"可克达拉":[172.8,166.8,65],"昆玉":[130.8,265.1,65],"胡杨河":[223.1,161.5,65],"香港":[587.3,541.6,81],"澳门":[578.1,544.4,82]};
// On this mirror the map and all profile images are local. Only a deliberate
// submission contacts the owner. Never include sign-in cookies or raw screenshots.
async function request(data) {
 if(!data){
  const res=await fetch('./directory.json',{credentials:'omit',cache:'no-cache'})
  if(!res.ok)throw Error('公开名录加载失败')
  return res.json()
 }
 if(!['recommend','wish'].includes(data.action))throw Error('请从公开页面操作。')
 const allowed=data.action==='wish'?['action','city','device','remove']:['action','kind','name','link','city','skills','consult','detail','type','request','website']
 const body=Object.fromEntries(allowed.map(k=>[k,data[k]]))
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000)
 let res,result
 try{
  res=await fetch('https://submit.shefixes.space/api/map',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'application/json','X-SheFixes':'1'},body:JSON.stringify(body),signal:abort.signal})
  if(!(res.headers.get('content-type')||'').includes('application/json'))throw Error()
  result=await res.json()
  if(res.ok&&(res.status!==202||result?.ok!==true||result.queued!==true))throw Error()
 }catch{
  const err=new Error(data.action==='wish'?'暂时无法确认这次操作，请稍后重试。':'投稿通道暂时不可用，未能确认送达。可先复制草稿，稍后再试。')
  err.offline=true
  throw err
 }finally{clearTimeout(timer)}
 if(!res.ok){const busy=res.status===429||res.status>=500;const err=new Error(busy?'投稿通道暂时休息，请保留草稿，稍后再试。':result.error||'请求未完成，请稍后再试。');err.offline=busy;throw err}
 return result
}
function offerDraft(form,item){
 const summary=[{'other':'推荐女师傅','self':'我是女师傅','fix':'信息纠错与下架'}[item.kind],...['name','city','skills','consult','link','request','detail'].map(k=>typeof item[k]==='string'?item[k].trim():'')].filter(Boolean).join('\n')
 const block=document.createElement('div')
 block.className='copyDraft'
 const btn=document.createElement('button')
 btn.type='button';btn.className='soft';btn.textContent='复制投稿草稿'
 btn.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(summary);btn.textContent='已复制，请保存在自己的备忘录里'}
  catch{let t=block.querySelector('textarea');if(!t){t=document.createElement('textarea');t.readOnly=true;t.value=summary;block.append(t)}t.focus();t.select();btn.textContent='请长按下方文字复制'}
 })
 block.append(btn);form.prepend(block)
}
const init=await request();

const profiles=init.profiles,cities={};
for(const n of [...Object.keys({"上海":[671.9,385.8,31],"广州":[572.9,530.1,44],"昆明":[416.7,504.1,53],"成都":[437.2,413.5,51],"厦门":[641.0,500.8,35],"杭州":[656.6,403.8,33],"合肥":[614.5,383.8,34],"济南":[601.3,306.3,37],"武汉":[576.7,408.9,42],"深圳":[585.2,538.1,44]}),...Object.keys(atlasIndex)])if(profiles.some(p=>!p.status&&p.cities.includes(n)))cities[n]=atlasIndex[n];
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icons={
 map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17',
 heart:'M20.2 4.9a5.2 5.2 0 0 0-7.4 0L12 5.8l-.9-.9a5.2 5.2 0 1 0-7.4 7.4L12 21l8.2-8.7a5.2 5.2 0 0 0 0-7.4Z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.4',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM7 10V8a5 5 0 0 1 10 0v2m-5 4v3',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l5 5',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',focus:'M3 8V5q0-2 2-2h3M16 3h3q2 0 2 2v3M21 16v3q0 2-2 2h-3M8 21H5q-2 0-2-2v-3M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pin:'M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 users:'M3 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M13.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 3.5a4 4 0 0 1 0 7.3M18.5 14a5 5 0 0 1 3 5v1',
 tool:'M14 6l4-4a6.6 6.6 0 0 0-8.3 8.6L3 17.4a2.6 2.6 0 0 0 3.6 3.7l6.9-6.8a6.6 6.6 0 0 0 8.5-8.2l-4.1 4.1Z',
 down:'M6 9l6 6 6-6',close:'M5 5l14 14m0-14L5 19',arrow:'M3 12h17M14 6l6 6-6 6',
 reset:'M4 10a8.6 8.6 0 1 1 2 8M3 4v6h6',copy:'M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM3 15V4q0-2 2-2h10',
 out:'M13 3h8v8M21 3 10 14M9 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-4',
 warn:'M12 8v5m0 3v.1M2 18 10.1 4q1.9-3.1 3.8 0L22 18q1.4 3-2 3H4q-3.4 0-2-3Z'
};
const icon=n=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const badges={
 leaf:['#ddf1df','#287254','M12 22c1-10 5-13 11-13-1 6-4 9-9 9M12 22C11 12 7 9 1 9c1 6 4 9 9 9M12 13C6 7 11 3 12 1c2 2 6 6 0 12Z'],
 rabbit:['#ffe5cf','#a14717','M7 11C0-3 10-1 11 9h2c1-10 11-12 4 2 8 9-1 11-5 11S-1 20 7 11ZM8 15v1M16 15v1M11 18l1 1 1-1'],
 flower:['#ebdffa','#795093','M9 7C8-1 16-1 15 7 22 2 26 10 18 12 26 16 20 22 15 17 16 25 8 25 9 17 3 22-1 16 6 12-2 10 2 2 9 7ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
 drill:['#dde9fb','#36578c','M3 4h12v8H3Q1 8 3 4ZM15 5l4 1v4l-4 1M19 8h4M10 12l2 7H6l-2-7m1 7h8v3H5ZM6 7h5'],
 orange:['#ffebc1','#b66013','M20.5 14a8.5 8 0 1 1-17 0 8.5 8 0 1 1 17 0ZM12 6Q13 1 19 2q-2 5-7 4L9 2M7 14q0-2 2-3'],
 hammer:['#e7f5bd','#4d7026','M5 4h5l5 5-4 4-5-5H2ZM13 7l4-4 4 4-4 4M10 12l-8 8 3 2 8-8'],
 toolbox:['#ffe1ed','#973c6f','M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V3h8v4M2 13h20M7 11v4m10-4v4'],
 bolt:['#e8e4ff','#6240b0','M14 1 4 14h7l-1 9 10-14h-7Z'],
 drop:['#d9f3fb','#2b7499','M20 15a8 8 0 1 1-16 0c0-4 8-13 8-13s8 9 8 13ZM8 15q0 3 3 4'],
 wrench:['#fce5e7','#a94858',icons.tool],
 house:['#e4f2dc','#476d38','M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7'],
 flame:['#ffead9','#c65221','M12 1c2 4 0 7-2 10L7 7C0 16 5 22 12 22c9 0 12-12 0-21ZM12 22q-5-1 0-8 5 7 0 8Z'],
 x:['#ddeef8','#286182','M3 3h5l13 18h-5ZM3 21l6-8M15 11l6-8h-5l-4 5'],
 frog:['#e3f5d2','#488143','M3 11a4 4 0 1 1 6-5h6a4 4 0 1 1 6 5C29 25-5 25 3 11ZM6 8v.4M18 8v.4M8 15q4 4 8 0'],
 rain:['#dfe6fe','#5563a4','M17 15a5 5 0 1 0 1-10A7 7 0 0 0 5 9a3 3 0 1 0 0 6ZM9 18l-1 3m5-2-1 3m5-4-1 3'],
 car:['#ffebd4','#a05616','M3 11l3-7h12l3 7Zm0 0v9h3v-2h12v2h3v-9M6 14h2m8 0h2']
};
function avatar(p){
 // The top-left 264 px of each 1220 px wide reference panel is its avatar.
 if(p.panel&&!p.face)return '<span class="avatar original" aria-hidden="true"><img src="'+p.panel+'" alt=""></span>';
 if(p.face)return '<span class="avatar userFace"><img src="'+esc(p.face)+'" alt=""></span>';
 const [bg,ink,path]=badges[p.icon]||badges.wrench;
 return '<span class="avatar" style="background:'+bg+';color:'+ink+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="'+path+'"/></svg></span>';
}

const trades={
 '水路维修':/水电|水路|卫浴|漏水|马桶|水管|水龙头/,
 '电路维修':/水电|电路|灯具|电工|插座/,
 '家居安装':/安装|组装|拆装|五金|换锁/,
 '家庭维修':/家庭维修|家居维修|家具维修|维修师傅/,
 '家电维修':/家电维修|电器维修/,
 '家电清洗':/家电清洗|洗衣机清洗/,
 '开锁换锁':/门锁|开锁|换锁/,
 '管道疏通':/管道疏通|通下水/,
 '装修施工':/装修|改造|施工|翻新|木工|空间设计/,
 '智能家居':/智能家居/,
 '汽车维修':/汽修|汽车维修/,
 '技能学习':/工坊|技能|课程|工具分享|DIY/
};
const aliases=[
 [/^(?:换灯|装灯|灯坏了|修灯|电工|修电|跳闸|电路|灯具|开关|插座)$/,'电路维修'],
 [/^(?:修马桶|换马桶|装马桶|马桶|修水管|修水龙头|水龙头|水管|漏水|水工|卫浴)$/,'水路维修'],
 [/^(?:家装|安装家具|组装家具|装家具|装柜子|打孔)$/,'家居安装'],
 [/^(?:通下水|堵了|疏通|下水道)$/,'管道疏通'],
 [/^(?:换锁|装锁|修锁|锁匠|开锁)$/,'开锁换锁'],
 [/^(?:洗空调|清洗空调|清洗洗衣机)$/,'家电清洗'],
 [/^(?:汽修|修车)$/,'汽车维修']
];
const option=(s,v=s)=>new Option(s,v);
$('city').add(option('全部城市',''));
Object.keys(cities).sort((a,b)=>a.localeCompare(b,'zh-CN')).forEach(k=>$('city').add(option(k)));
$('city').add(option('城市待定','?'));
$('trade').add(option('全部工种',''));
Object.keys(trades).forEach(k=>$('trade').add(option(k)));
const record=new Map(profiles.map(p=>[p.id,p]));
const storageKey='she-repairs-bookmarks-v1';
let saved=new Set(),saveLocal=true,favMode=false;
try{saved=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]').filter(x=>record.has(x)))}catch{saveLocal=false}
function filterText(s){return s.toLowerCase().replace(/[\s\-·｜|、，,@＠🐰]+/gu,'')}
function isMatch(p){
 if(favMode&&!saved.has(p.id))return false;
 if($('kind').value&&$('kind').value!==p.type)return false;
 const work=p.tags.join(' ')+' '+p.intro;
 if($('trade').value&&!trades[$('trade').value].test(work))return false;
 const hay=filterText([p.name,p.cities.join(' '),p.type,work,p.consult,p.note,p.number,...(p.related||[])].join(' '));
 let terms=$('query').value.toLowerCase().trim().split(/[\s、，,]+/).filter(Boolean);
 return terms.every(t=>{
   const city=Object.keys(cities).find(k=>t.startsWith(k));
   if(city){
     if(!p.cities.includes(city))return false;
     t=t.slice(city.length).replace(/^市/,'');
   }
   if(!t||hay.includes(filterText(t)))return true;
   const alias=aliases.find(([re])=>re.test(t));
   return alias?trades[alias[1]].test(work):false;
 });
}
function selected(p){
 const city=$('city').value;
 return !city||(city==='?'?!!p.status:p.cities.includes(city));
}
const meta=p=>'<div class="meta">'+icon('pin')+(p.cities.length?esc(p.cities.join(' / ')):'华东地区')+'<span class="sep"></span>'+esc(p.type)+'</div>';
function tags(p,limit=Infinity){
 return '<div class="tags">'+p.tags.slice(0,limit).map(t=>'<span>'+esc(t)+'</span>').join('')+(p.tags.length>limit?'<span class="more">+'+(p.tags.length-limit)+'</span>':'')+'</div>';
}
const ageLabel=p=>{
 const age=Date.now()-Date.parse(p.updated||'2026-12-26');
 return age>365*864e5?'长期未更新':age>182*864e5?'请确认最新情况':'';
};
const note=p=>'<span class="warning">'+icon('warn')+esc(p.note)+'</span>';
function heart(p,large=false){
 const on=saved.has(p.id);
 return '<button data-star="'+p.id+'" aria-label="'+(on?'取消收藏':'收藏')+esc(p.name)+'" aria-pressed="'+on+'" class="'+(large?'starFull':'heart')+(on?' on':'')+'">'+icon('heart')+(large?(on?'已收藏':'收藏'):'')+'</button>';
}
function card(p){
 return '<article class="entry"><div class="card-head">'+avatar(p)+'<div><h3><button class="name" data-detail="'+p.id+'" title="'+esc(p.name)+'">'+esc(p.name)+'</button></h3>'+meta(p)+'</div>'+heart(p)+'</div>'+tags(p,3)+'<div class="bottom">'+(p.note||ageLabel(p)?note({note:p.note||ageLabel(p)}):'<span><b class="xhs">小红书</b>'+'<span class="guideLabel">'+esc(p.consult?'找 '+p.consult:p.guide||'查看主页')+'</span>'+'</span>')+'<span class="go">查看详情 '+icon('arrow')+'</span></div></article>';
}
const mapHelp=document.getElementById('mapHelp');
function render(reset=true){
 const matches=profiles.filter(isMatch),shown=matches.filter(selected),city=$('city').value;
 const n=matches.filter(p=>p.status).length;
 $('dirTitle').textContent=favMode?'我的收藏':city==='?'?'城市待定':city?city+' · 女师傅':'找女师傅';
 $('dirTitle').title=favMode?'收藏保存在当前浏览器':'女师傅及女工团队';
 $('favorites').classList.toggle('active',favMode);$('home').classList.toggle('active',!favMode);
 $('favorites').setAttribute('aria-current',favMode?'page':'false');$('home').setAttribute('aria-current',favMode?'false':'page');
 document.body.classList.toggle('favmode',favMode);
 $('favSize').textContent=saved.size;$('favSize').hidden=!saved.size;
 const any=!!(city||$('query').value||$('trade').value||$('kind').value);
 $('clear').hidden=!any;$('erase').hidden=!$('query').value;
 document.querySelectorAll('.selectors select').forEach(el=>el.parentElement.classList.toggle('chosen',!!el.value));
 $('stats').innerHTML='收录 <b>'+profiles.length+'</b> 个账号 <em>·</em> 涉及 <b>'+Object.keys(cities).length+'</b> 座城市';
 const uncertain=city&&city!=='?'?shown.filter(p=>p.status).length:0;
 $('results').innerHTML=uncertain?'本市 <b>'+(shown.length-uncertain)+'</b> 个账号，另有 '+uncertain+' 个城市待确认':'共 <b>'+shown.length+'</b> 个账号';
 $('pending').hidden=!!city||!n;
 $('pending').textContent='城市待定（'+n+'）';
 const emptySaved=favMode&&!saved.size;
 const msg=emptySaved?'还没有收藏': '没有找到匹配的账号';
 const tips=emptySaved?'点击名片上的爱心，把想再看的师傅存到这里。':'试试更换城市、工种或搜索关键词。';
 $('list').innerHTML=shown.length?shown.map(card).join('')+'<p class="end">公益信息导航 · 资料来自公开主页和投稿，未核验资质及接单状态。<br>名录同步于 '+esc(init.stamp)+'（北京时间）<br>'+(favMode?'收藏仅保存在当前浏览器。':'服务范围及预约方式请以师傅最新说明为准。')+'</p>':'<div class="empty">'+icon(emptySaved?'heart':'search')+'<h3>'+msg+'</h3><p>'+tips+'</p><button data-act="wish">期待我的城市点亮</button><br><button id="emptyReset">'+(emptySaved?'浏览全国名录':'清空筛选')+' '+icon('arrow')+'</button></div>';
 if(mapHelp&&shown.length&&!favMode)$('list').append(mapHelp);
 if(reset)$('list').scrollTop=0;
 paint(matches);
}
function compact(){return matchMedia('(max-width:820px)').matches}
function seeList(){if(compact())$('directory').scrollIntoView({block:'start',behavior:'instant'})}
function reset(mode=favMode){
 favMode=mode;
 for(const id of ['query','trade','kind','city'])$(id).value='';
 zoom(1,true);
 render();
}
function home(e){
 if(e)e.preventDefault();
 reset(false);
 window.scrollTo({top:0,behavior:'instant'});
}
$('brand').onclick=home;$('home').onclick=home;
$('favorites').onclick=()=>{if(favMode)home();else{reset(true);seeList()}};
$('clear').onclick=()=>reset();
$('query').oninput=()=>render();
$('erase').onclick=()=>{$('query').value='';$('query').focus();render()};
$('query').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();seeList()}};
for(const id of ['city','trade','kind'])$(id).onchange=()=>{zoom(1,true);render()};
$('pending').onclick=()=>{$('city').value='?';zoom(1,true);render()};

const view=$('mapViewport'),frame=$('mapFrame'),layer=$('pinLayer');
const mini=document.querySelector('#land').cloneNode(true);
mini.id='mini';document.querySelector('#islands svg').replaceChildren(mini);
let scale=1,tx=0,ty=0;
const shifts={
 '广州':[-19,-7,'left'],'深圳':[22,35,'right'],'合肥':[0,-6,'above'],'杭州':[18,32,'right'],'上海':[14,-12,'right'],
 '武汉':[-6,8,'left'],'成都':[0,0,'left'],'昆明':[0,0,'left']
};
const tight={
 '济南':[0,-13,'right'],'合肥':[2,-16,'left'],'上海':[40,-30,'right'],'杭州':[28,41,'right'],
 '成都':[-12,0,'left'],'武汉':[-12,34,'left'],'广州':[-26,-10,'left'],'深圳':[26,59,'right'],'厦门':[24,15,'right'],
 '昆明':[-12,0,'left']
};
function paint(matches=profiles.filter(isMatch)){
 const city=$('city').value;
 const width=frame.offsetWidth;
 const size=Math.max(Math.min(12,width/35),Math.min(19,width/55));
 layer.style.setProperty('--pinSize',size+'px');
 layer.style.setProperty('--unzoom',1/scale);
 let pins='',lines='';
 const active=new Set(),occupied=[];
 if(city!=='?'){
   for(const [name,[x,y,region]] of Object.entries(cities)){
     const count=matches.filter(p=>!p.status&&p.cities.includes(name)).length;
     if(!count)continue;
     active.add(String(region));
     const [a,b,side]=(width*scale<665&&tight[name])||shifts[name]||[0,0,'right'];
     const proportion=1/scale;
     let px=x+a*proportion,py=y+b*proportion;
     if(!shifts[name]&&!tight[name]&&window.placeNewCity){
      [px,py]=window.placeNewCity(x,y,occupied,width*scale);
     }
     occupied.push([px,py]);
     const chosen=city===name;
     if(px!==x||py!==y)lines+='<path d="M'+x+' '+y+' L'+px+' '+py+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(3.2/scale)+'"/>';
     pins+='<button type="button" class="pin '+side+(chosen?' selected':city?' dim':'')+'" data-city="'+name+'" aria-label="'+name+'，已收录 '+count+' 个账号" aria-pressed="'+chosen+'" style="left:'+px/9+'%;top:'+py/6.8+'%"><svg viewBox="0 0 40 46" aria-hidden="true"><path stroke="white" stroke-width="2.6" d="M20 44Q2 30 2 19a18 18 0 0 1 36 0Q38 30 20 44Z"/><text x="20" y="24.8" text-anchor="middle">'+count+'</text></svg><strong>'+name+'</strong></button>';
   }
 }
 const region=String(cities[city]?.[2]);
 document.querySelectorAll('#land .province').forEach(el=>{
  el.classList.toggle('has',active.has(el.dataset.code));
  el.classList.toggle('selected',el.dataset.code===region&&active.has(region));
 });
 layer.innerHTML=pins?'<svg class="leader" viewBox="0 0 900 680" aria-hidden="true">'+lines+'</svg>'+pins:'<div class="mapHint">'+(city==='?'||matches.length?'服务城市未确定，暂未标在地图上':favMode&&!saved.size?'收藏后可在地图上查看':'当前筛选暂无城市匹配')+'</div>';
 if(window.drawWishes)window.drawWishes(occupied,width*scale);
}
let drag=null,eatClick=false;
function shift(){
 const mx=Math.max(0,(frame.offsetWidth*scale-view.offsetWidth)*.5+view.offsetWidth*.16);
 const my=Math.max(0,(frame.offsetHeight*scale-view.offsetHeight)*.5+view.offsetHeight*.24);
 tx=scale<=1?0:Math.min(mx,Math.max(-mx,tx));ty=scale<=1?0:Math.min(my,Math.max(-my,ty));
 frame.style.transform='translate(-50%,-50%) translate('+tx+'px,'+ty+'px) scale('+scale+')';
}
function zoom(z,quiet=false){
 const before=scale;
 scale=Math.max(1,Math.min(3.375,z));
 // Zoom towards the selected city or the part of the map with the most pins.
 const [x,y]=cities[$('city').value]||[570,411];
 if(before===1&&scale>1){tx=-(x-450)*frame.offsetWidth/900*(scale-1);ty=-(y-340)*frame.offsetHeight/680*(scale-1)}
 else{tx*=scale/before;ty*=scale/before}
 view.classList.toggle('zoom',scale>1);$('atlas').classList.toggle('zoomed',scale>1);
 $('minus').disabled=scale<=1;$('plus').disabled=scale>=3.375;
 shift();if(!quiet)paint();
}
$('plus').onclick=()=>zoom(scale*1.5);
$('minus').onclick=()=>zoom(scale/1.5);
$('recenter').onclick=()=>{$('city').value='';zoom(1,true);render()};
view.onpointerdown=e=>{
 eatClick=false;
 if(scale===1||e.button!==0||!e.isPrimary)return;
 drag=[e.clientX,e.clientY,tx,ty];
};
view.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const x=e.clientX-drag[0],y=e.clientY-drag[1];
 if(Math.hypot(x,y)>4&&!eatClick){eatClick=true;view.setPointerCapture(e.pointerId);view.classList.add('moving')}
 if(eatClick){tx=drag[2]+x;ty=drag[3]+y;shift()}
};
view.onpointerup=view.onpointercancel=()=>{drag=null;view.classList.remove('moving')};
layer.onclick=e=>{
 const b=e.target.closest('[data-city]');
 if(!b||eatClick&&e.detail!==0)return;
 const name=b.dataset.city;
 $('city').value=$('city').value===name?'':name;
 render();seeList();
 if(!compact()&&e.detail===0)layer.querySelector('[data-city="'+name+'"]')?.focus({preventScroll:true});
};
new ResizeObserver(()=>{shift();paint()}).observe(frame);

const modal=$('modal'),detail=$('detail');
let timer;
function notify(msg){
 let el=$('toast');
 if(modal.open)el=modal.querySelector('.notice')||modal.appendChild(Object.assign(document.createElement('span'),{className:'notice',role:'status'}));
 el.textContent=msg;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{el.hidden=true},2000);
}
function star(p){
 if(saved.has(p.id))saved.delete(p.id);else saved.add(p.id);
 try{localStorage.setItem(storageKey,JSON.stringify([...saved]));saveLocal=true}catch{saveLocal=false}
 const on=saved.has(p.id);
 render(false);
 if(modal.open){
  detail.querySelector('[data-star]').outerHTML=heart(p,true);
  detail.querySelector('[data-star]').focus({preventScroll:true});
 }else document.querySelector('#list [data-star="'+p.id+'"]')?.focus({preventScroll:true});
 notify((on?'已收藏':'已取消收藏')+(saveLocal?'':' · 仅本次打开有效'));
}
function copyLine(label,value){
 return '<div class="line"><div><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div><button class="textAction" aria-label="复制'+esc(value)+'" data-copy="'+esc(value)+'">'+icon('copy')+'复制</button></div>';
}
async function copyValue(v){
 try{
   await navigator.clipboard.writeText(v);notify('已复制到剪贴板');
 }catch{
   const t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;left:1px;top:1px;opacity:0';modal.append(t);t.select();
   let done=false;try{done=document.execCommand('copy')}catch{}t.remove();
   notify(done?'已复制到剪贴板':'请选中文字后手动复制');
 }
}
function openModal(html){
 detail.innerHTML=html;modal.showModal();document.body.style.overflow='hidden';modal.scrollTop=0;
}
function show(p){
 const target=p.consult||p.name;
 const link='https://www.xiaohongshu.com/search_result?keyword='+encodeURIComponent(target);
 const heads='<div class="profileTop"><h2 id="dialogTitle">'+esc(p.name)+'</h2>'+meta(p)+tags(p)+(p.note?note(p):'')+'</div>';
 const find='<div class="finding"><h3><span class="xhs">小红书</span> '+(p.consult?'找谁咨询':'怎么找到她')+'</h3>'+
  '<p>'+esc(p.contact)+'</p><div class="contact">'+
  copyLine(p.consult?p.guide+' · 搜这个昵称':'搜索主页昵称',target)+
  (p.related?copyLine(p.related[0],p.related[1]):'')+
  (p.number?copyLine(p.consult?'核对原主页 · 小红书号':'也可以搜小红书号',p.number):'')+
  '</div><div class="actions"><a href="'+link+'" rel="noreferrer noopener" target="_blank" class="primary" aria-label="在小红书搜索'+esc(target)+'">'+icon('search')+'去小红书搜索 '+icon('out')+'</a>'+heart(p,true)+'</div></div>';
 const panel=p.panel?'<section class="source"><div class="sourceLabel"><h3>主页摘录</h3><button data-expand="'+p.id+'" class="textAction">'+icon('focus')+'放大查看</button></div><button class="sheet" data-expand="'+p.id+'" aria-label="放大'+esc(p.name)+'主页摘录"><img decoding="async" src="'+esc(p.panel)+'" alt="'+esc(p.name)+(p.excerpt?'的头像、简介和笔记封面':'的头像与服务清单封面')+'"></button></section>':'';
 const service='<section class="moreInfo"><h3>服务与动态</h3><p>'+esc(p.intro)+'</p></section>';
 const foot='<div class="foot"><button class="textAction" data-act="fix" data-id="'+p.id+'">本人更新 · 纠错或下架</button><br>'+esc(p.updated?'整理于 '+p.updated:'整理自 2026 年 12 月 26 日的小红书截图')+'。'+(ageLabel(p)?ageLabel(p)+'。':'')+'搜索会打开外部网站，请核对账号和接单情况。</div>';
 modal.classList.toggle('hasPanel',!!p.panel);
 openModal('<div class="profileGrid">'+heads+find+panel+service+foot+'</div>');
}
const lightbox=$('lightbox');
function setSize(big){
 $('fullRef').classList.toggle('big',big);
 $('toggleSize').textContent=big?'适应窗口':'查看原尺寸';
 $('toggleSize').setAttribute('aria-pressed',String(big));
 $('imageScroll').scrollTo(0,0);
}
function expand(p){
 $('largeTitle').textContent=p.name+' · 主页摘录';
 $('fullRef').src=p.panel;$('fullRef').alt=p.name+'的小红书资料卡';
 setSize(false);lightbox.showModal();
}
$('closeLarge').onclick=()=>lightbox.close();
$('toggleSize').onclick=$('fullRef').onclick=()=>setSize(!$('fullRef').classList.contains('big'));
lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};
lightbox.onclose=()=>$('fullRef').removeAttribute('src');
$('about').onclick=()=>{
 openModal('<h2 id="dialogTitle">关于她在修</h2><p class="intro">让有手艺的女性被看见，让需要她们的人找到她们。</p>'+
 '<h3>这张地图想做什么？</h3><p>有人在评论区问「广州有吗？」也有女师傅希望全国的同行能被找到。我们把散落在不同城市的女工团队和独立师傅整理到一起，方便你按城市和工种认识她们。</p>'+
 '<h3>地图上的数字怎么读？</h3><p>数字代表该城市被收录的账号数。跨城市团队在各地分别计数，在名录里只算一次。服务城市不明确的账号，可以通过「城市待定」筛选查看。地图只显示城市，点位不代表住址或完整服务范围。</p>'+
 '<h3>使用前请留意</h3><p>初始资料来自小红书公开主页。头像和主页摘录保留整理时的样貌，请以原主页的最新信息为准。收录只为方便查找，不代表合作或推荐。没有核验身份、资质或当前接单状态。请自行确认上门人员、服务范围、收费和时间。本站不提供预约、派单、交易或担保。</p>'+
 '<h3>投稿与隐私</h3><p>投稿文字经腾讯云境外节点传给原站，整理者核对后才会收录。识别截图在本机完成，原图不上传。收藏留在浏览器，城市期待用本机随机编号去重。需要修改或移除资料，请在名片底部提交申请。</p>'+
 '<p class="foot">省级地图数据来自 <a href="https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json" rel="noreferrer noopener" target="_blank">阿里云 DataV '+icon('out')+'</a>，仅供城市分布示意。</p>');
};
$('close').onclick=()=>modal.close();
modal.onclose=()=>{modal.classList.remove('hasPanel');document.body.style.overflow='';modal.querySelector('.notice')?.remove()};
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.star)star(record.get(b.dataset.star));
 if(b.dataset.detail)show(record.get(b.dataset.detail));
 if(b.dataset.copy)copyValue(b.dataset.copy);
 if(b.dataset.expand)expand(record.get(b.dataset.expand));
 if(b.id==='emptyReset'){if(favMode&&!saved.size)home();else reset()}
});
zoom(1,true);render();

(()=>{
const view=$('work'),dlg=$('desk'),formOnly=false;
const ids=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const privateInfo=s=>/(?:\d[\s\-_.]*){11}|微信|加微|手机号|电话|邮箱|身份证|二维码/.test(s.normalize('NFKC'));
const faceOK=()=>'';
const order=Object.keys(atlasIndex).filter(n=>/^[\u3400-\u9fff·]{2,18}$/.test(n)).sort((a,b)=>a.localeCompare(b,'zh-CN'));
const cityOf=s=>order.includes(s)?s:order.includes(s.replace(/市$/,''))?s.replace(/市$/,''):'';
const options=order.map(n=>'<option value="'+esc(n)+'"></option>').join('');
const skillNames=['家庭维修','水电维修','电路维修','水路卫浴','家具安装','家居组装','家电清洗','家电维修','漏水检测','门锁安装','管道疏通','装修施工','智能家居','汽车维修','技能分享'];
const roles={self:'我是女师傅',other:'推荐女师傅',fix:'信息纠错与下架',wish:'期待城市',folder:'文件夹导入'};
const normal=['self','other','folder'],kinds=['女工账号','独立师傅','女工团队','组建中'];

let db=init,editing=null;
let device=ids(),my=[];
try{device=localStorage.getItem('sf:device')||device;localStorage.setItem('sf:device',device);my=JSON.parse(localStorage.getItem('sf:mine')||'[]')}catch{}
function votes(){return Object.fromEntries(Object.entries(db.wishes).filter(([n])=>!cities[n]&&atlasIndex[n]))}
window.placeNewCity=(x,y,taken,w)=>{
 const unit=Math.max(.7,Math.min(1.7,800/w));
 for(let dist=0;dist<=230;dist+=24)for(let i=0;i<12;i++){
  const a=i*Math.PI/6,X=x+Math.sin(a)*dist,Y=y-Math.cos(a)*dist;
  if(X<50||X>810||Y<105||Y>605)continue;
  if(!taken.some(([u,v])=>Math.abs(X-u)<94*unit&&Math.abs(Y-v)<56*unit))return [X,Y];
 }
 return [x,y]
};
window.drawWishes=(used,w)=>{
 if($('city').value||$('kind').value||$('trade').value||$('query').value||favMode)return;
 for(const [name,count] of Object.entries(votes())){
  const [x,y]=atlasIndex[name], [X,Y]=window.placeNewCity(x,y,used,w);
  const el=document.createElement('button');el.className='wishPin';el.dataset.act='wish';el.dataset.area=name;
  el.style.left=X/9+'%';el.style.top=Y/6.8+'%';
  el.innerHTML=icon('heart')+esc(name)+' '+count;
  el.title=name+' · '+count+' 份期待';layer.appendChild(el);used.push([X,Y]);
 }
};
const btn=(a,t,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-act="'+a+'" '+attrs+'>'+t+'</button>';
const action=(a,t)=>btn(a,t,'solid');
const go=(a,t)=>btn(a,t,'soft');
const input=(label,name,val='',hint='',limit=56)=>'<label>'+label+'<input autocomplete="off" name="'+name+'" value="'+esc(val)+'" maxlength="'+limit+'" placeholder="'+esc(hint)+'" '+(name==='city'?'list="areas"':'')+'></label>';
const selects=(label,name,arr,val)=>'<label>'+label+'<select name="'+name+'">'+arr.map(k=>'<option '+(val===k?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select></label>';
let panel='';
const jumpBack=()=>{
 if(formOnly||!dlg.open)return;
 dlg.close()
};
function display(id,title,info,body,back='start'){
 panel=id;
 view.innerHTML='<div class="topline">'+(back?btn(back,'← 返回','back'):'<span>她在修　/　'+('SheFixes')+'</span>')+'</div><h2 id="deskTitle">'+title+'</h2><p class="lead">'+info+'</p><div id="alertLine" hidden role="status"></div>'+body+'<datalist id="areas">'+options+'</datalist>';
 if(!formOnly){
  dlg.classList.toggle('admin',id==='manage');if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 }else window.scrollTo(0,0);
}
function message(s,bad=false){
 const el=$('alertLine');if(!el)return;
 el.hidden=false;el.classList.toggle('problem',bad);el.textContent=s;
 if(dlg)dlg.scrollTop=0;else el.scrollIntoView({block:'nearest'});
}

function start(){
 const cards=[
  ['other','users','推荐女师傅','提供她的小红书昵称或主页链接'],
  ['self','tool','我是女师傅','介绍自己或所在团队'],
  ['wish','heart','期待我的城市点亮','为还没有师傅的城市留一颗心'],
  ['fix','reset','信息纠错与下架','修改资料，也可以申请移除']
 ];
 display('start','点亮地图','你的一条线索，可能刚好帮到同城的另一个人。','<div class="doors">'+cards.map(([k,i,t,h])=>btn(k,'<span>'+icon(i)+'</span><div><strong>'+t+'</strong><small>'+h+'</small></div>','door')).join('')+'</div><p class="tip">公益收录，不收取费用。投稿交给整理者核对，请勿填写姓名、电话或住址。连接不上投稿服务时，可复制草稿。</p>','')
}
const splitTags=s=>[...new Set(s.split(/[，、,|｜ /]+/).filter(Boolean))].slice(0,10);
function highlightTags(){
 const sel=splitTags($('workForm').elements.skills.value);
 view.querySelectorAll('.tag').forEach(el=>el.classList.toggle('chosen',sel.includes(el.dataset.skill)));
}

function form(d={},mode='submit'){
 const review=mode!=='submit',fix=d.kind==='fix';
 editing={...d,mode};
 const source=review||fix?'':'<label class="picker">'+icon('plus')+'从小红书主页截图识别<input type="file" id="readPhoto" accept="image/png,image/jpeg,image/webp"><span>在本机识别，原图不上传</span></label>';
 const common=input(fix?'需要修改的主页昵称':'小红书主页昵称','name',d.name,'填写完整昵称');
 const fields=fix?selects('申请类型','request',['信息纠错','我是本人，更新资料','账号失效','申请下架'],d.request):
 '<div class="fields">'+input('服务城市','city',d.city,'例如 深圳')+selects('账号类型','type',kinds,d.type)+'</div>'+input('服务工种','skills',d.skills,'多选或用顿号分隔',100)+
 '<div class="chips">'+skillNames.map(n=>btn('tag',n,'tag','data-skill="'+n+'"')).join('')+'</div>'+input('预约账号（选填）','consult',d.consult,'只填主号明确指定的预约昵称');
 const link=mode==='update'?'':input('小红书主页或分享链接（选填）','link',d.link,'粘贴小红书分享链接',500);
 display('form',review?'核对资料':roles[d.kind],review?'核对主页和预约指引后提交。说明会随名片展示，来源链接只在审核时可见。':fix?'说明哪里需要调整，整理者会核实后处理。':'昵称或小红书链接至少填一项。请以主页最新公开资料为准。',
 '<form id="workForm"><input tabindex="-1" class="guard" name="website" autocomplete="off" aria-hidden="true">'+source+common+fields+link+
 '<label>'+(fix?'情况说明':'服务介绍（选填）')+'<textarea name="detail" maxlength="210" placeholder="请勿填写手机号、微信及住址">'+esc(d.detail||'')+'</textarea></label>'+
 (review?input('接单提醒（选填）','note',d.note,'例如 仅接受预约'):'')+
 '<label class="tick"><input type="checkbox" required name="confirm"><span class="tinytext">'+(review?'我已核对资料和公开范围':'我只提交公开信息，同意经腾讯云境外节点转交原站整理者审核。')+'</span></label><div class="actions"><button type="submit" class="primary">'+(review?'确认并更新名录':fix?'提交申请':'提交给整理者')+'</button></div></form>',review?'manage':'start');
 if(!fix){highlightTags();$('workForm').elements.skills.oninput=highlightTags}
 if($('readPhoto'))$('readPhoto').onchange=readPhoto;
 $('workForm').onsubmit=async e=>{
  e.preventDefault();const f=e.currentTarget,b=f.querySelector('[type=submit]');b.disabled=true;
  const item={...d,...Object.fromEntries(new FormData(f))};
  try{
   if(review)throw Error('此入口仅接收公开投稿。')
   f.querySelector('.copyDraft')?.remove();await request({...item,action:'recommend'});
   if(!f.isConnected)return;
   display('sent','已收到，谢谢你！',fix?'整理者会核对这条申请。':'投稿已保存，待整理者审核。通过后会自动更新到地图上。',action('close','回到地图'),'');
  }catch(err){if(f.isConnected){message(err.message,true);if(err.offline)offerDraft(f,item)}}finally{b.disabled=false}
 };
}
let worker=null,reading=Promise.resolve();
async function recognise(file){
 if(!file||file.size>12*1024*1024)throw Error('请选择不超过 12 MB 的图片');
 const job=async()=>{const langText=worker?'':await fetch('./chinese.txt').then(r=>r.text());return new Promise((resolve,reject)=>{
  let lang='';
  if(!worker){
   worker=new Worker('./read.js');lang=langText;
  }
  const fail=()=>{clearTimeout(timer);worker?.terminate();worker=null;reject(Error('未能识别，请手动填写'))};
  const timer=setTimeout(fail,45000);
  worker.onerror=fail;
  worker.onmessage=({data:r})=>{
   clearTimeout(timer);
   if(r.error){fail();return}
   const compact=s=>s.replace(/\s+/g,'');
   const title=compact(r.title).replace(/^[^\u3400-\u9fffA-Za-z0-9]+|[^\u3400-\u9fffA-Za-z0-9）)]+$/g,'');
   let name=title.replace(/小红书号.*$/,'').slice(0,40);
   let number=(compact(r.handle).match(/(?:书号|号)[:：]?([a-zA-Z0-9_-]{4,24})/)||[])[1]||'';
   const bio=compact(r.bio),text=name+bio;
   const places=order.filter(n=>text.includes(n)).sort((a,b)=>text.indexOf(a)-text.indexOf(b));
   const skills=Object.entries({'家庭维修':/家庭维修|家居维修/,'水电维保':/水电维保/,'水电维修':/水电(?!维保)|电路|水路/,'漏水检测':/漏水/,'家电清洗':/家电清洗/,'家居组装':/家居组装/,'家具安装':/家具|安装/,'家电维修':/家电维修/,'管道疏通':/管道|通下水/,'汽车维修':/汽修|汽车维修/,'装修施工':/施工|装修/,'智能家居':/智能家居/,'技能分享':/技能分享|课程/}).filter(([,re])=>re.test(text)).map(([n])=>n);
   if(!skills.length&&text.includes('家修'))skills.push('家庭维修');
   const consult=(bio.match(/(?:预约|维修咨询|咨询|上门服务|女工队)[^\u4e00-\u9fa5]{0,5}[@＠]([\u3400-\u9fffA-Za-z0-9_\-]{2,23})/)||[])[1]?.split(/或|私信|此号/)[0]||'';
   const warnings=['截图文字需核对'];
   if(places.length>1)warnings.push('多个城市，请确认');
   if(privateInfo(number)||/\d{10}/.test(number)){number='';warnings.push('已略去疑似电话的账号')}
   if(privateInfo(name))name='';
   resolve({name,city:places.length===1?places[0]:'',number,skills:skills.join('、'),consult:privateInfo(consult)?'':consult,
    help:/私信不可用|无法回复|私信不回/.test(bio)?'主号可能无法回复私信，请看主页最新指引。':'',
    note:/暂停接单/.test(bio)?'曾发布暂停接单通知':'',face:faceOK(r.face),ocr:true,ref:warnings.join(' · ')});
  };
  worker.postMessage({file,lang});
 });
 };reading=reading.then(job,job);return reading;
}
async function readPhoto(e){
 const file=e.target.files[0],entry=editing,f=$('workForm');if(!file)return;
 const b=f.querySelector('button[type=submit]');b.disabled=true;message('正在本机识别主页，请稍候…');
 try{
  const result=await recognise(file);
  if(editing!==entry||!f.isConnected)return;
  for(const name of ['name','city','consult','skills'])if(result[name])f.elements[name].value=result[name];
  Object.assign(entry,result);highlightTags();
  message('已尝试识别。请核对昵称、城市、工种和预约账号。只会提交下方表单文字。')
 }catch(err){if(f.isConnected)message(err.message,true)}finally{b.disabled=false}
}

function wish(area=''){
 display('wish','期待我的城市点亮','一颗心代表一份期待，每座城市只记一次。提交后，城市名和随机设备编号将经腾讯云境外节点传给原站。',input('城市','city',area,'输入城市名，例如 西安')+
 '<div id="voteInfo" class="tip"></div><div class="chips">'+[...new Set([...Object.keys(votes()),'西安','北京','南京','长沙','重庆','苏州','天津','青岛'])].filter(n=>!cities[n]).slice(0,14).map(n=>btn('area',esc(n)+(votes()[n]?' · '+votes()[n]:''),'tag','data-area="'+esc(n)+'"')).join('')+'</div><div id="voteActions"></div>');
 view.querySelector('[name=city]').oninput=voteInfo;voteInfo();
}
function voteInfo(){
 const n=cityOf(view.querySelector('[name=city]').value.trim());
 $('voteInfo').textContent=!n?'请从城市列表中选择。':cities[n]?n+' 已有师傅，去看看她们。':n+' 有 '+(votes()[n]||0)+' 份期待。'+(my.includes(n)?'已记下你的心意。':'');
 $('voteActions').innerHTML=cities[n]?action('visit','查看'+esc(n)+'的师傅'):action('vote',my.includes(n)?'撤回我的期待':'♡ 期待点亮'+esc(n));
}
async function vote(){
 const city=cityOf(view.querySelector('[name=city]').value.trim());if(!city||cities[city])throw Error('请选择尚未收录的城市。');
 const remove=my.includes(city);
 const voteBtn=$('voteActions')?.querySelector('button');if(voteBtn)voteBtn.disabled=true;try{await request({city,device,action:'wish',remove})}finally{if(voteBtn)voteBtn.disabled=false}
 my=remove?my.filter(n=>n!==city):my.concat([city]);
 try{localStorage.setItem('sf:mine',JSON.stringify(my))}catch{}
 db.wishes[city]=Math.max(0,(db.wishes[city]||0)+(remove?-1:1));if(!db.wishes[city])delete db.wishes[city];jumpBack();reset(false);window.scrollTo(0,0);notify(remove?'已撤回':'已记录你对'+city+'的期待');
}


document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act,id,area,skill}=b.dataset;
 try{
  if(act==='start')start();
  else if(act==='close')jumpBack();
  else if(act==='wish')wish(area||cityOf($('query').value));
  else if(act==='area')wish(area);
  else if(act==='visit'){const n=cityOf(view.querySelector('[name=city]').value.trim());jumpBack();reset(false);$('city').value=n;render();seeList()}
  else if(act==='vote')await vote();
  else if(act==='self'||act==='other')form({kind:act});
  else if(act==='fix'){if(modal.open)modal.close();form({kind:'fix',name:record.get(id)?.name||''})}
  else if(act==='tag'){
   const s=$('workForm').elements.skills,tags=splitTags(s.value);
   s.value=(tags.includes(skill)?tags.filter(t=>t!==skill):[...tags,skill]).join('、');highlightTags();
  }
 }catch(err){if(!dlg.open)display('failed','操作未完成','请稍后再试。','','');message(err.message,true)}
});
$('deskClose').onclick=jumpBack;
dlg.onclose=()=>{panel='';view.replaceChildren()};

paint();
})();

})().catch(err=>{const el=document.getElementById('list');if(el){el.innerHTML='<p class="end">名录暂未加载成功，请稍后刷新。</p><a href="./">重新打开</a>'}console.error(err.message)})
