const root=document.querySelector('#app');
const link=(hash,label,cls='textlink')=>`<a class="${cls}" href="#${hash}">${label}</a>`;
const external=(url,label)=>`<a class="textlink" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const groupsList=groups.map((s,i)=>link('group/'+i,s)).join('');
document.querySelector('#drop').innerHTML=groupsList;
const back=link('home','‹ Trang chủ','back');
const section=(title,body,action='')=>`<section class="section"><div class="line"><h2>${title}</h2>${action}</div>${body}</section>`;
const grid=items=>'<div class="grid">'+items.join('')+'</div>';
const articleLink=i=>link('read/'+i,articles[i][0]);
const pictures=['✦  CLB ĐỌC SÁCH\n15:00  •  Phòng 2','◉  Ý tưởng\n├─ Hình ảnh   └─ Video','▤  YÊU CẦU\nVai trò  +  Bối cảnh','☷  BẢNG SO SÁNH\nA   ✓    B   ✓    C   ✓','✺  NGÀY ĐỌC SÁCH\nTHỨ SÁU  /  15 GIỜ','▶  00:08 ━━━━━ 00:20\n[ Góc đọc sách mới ]','▤  PDF   →   ▥  ÂM THANH\n▁▃▆▂▅▇▃▁','▦  VIỆC   NGƯỜI   HẠN\nThư mời    Mai    Thứ Ba','▧  SỔ TAY A5\n80 trang   •   35.000 đ','✓  KIỂM TRA NGUỒN\n□  Ngày   □  Số liệu'];
const colors=['#d8ebcc','#dcdaf2','#f0dbb6','#cddfed','#ebc5b5','#c5dcd3'];
function cover(i){if([4,5,6].includes(i))return `<img class="illustration" src="minh-hoa-${i}.png" alt="${["Poster Ngày đọc sách","Ví dụ phụ đề trên dòng thời gian video","Minh họa chuyển PDF thành bản nghe"][i-4]}">`;return `<div class="cover" aria-hidden="true" style="--bg:${colors[i%6]}"><span class="sheet">${pictures[i]}</span></div>`}
function story(i){return link('read/'+i,cover(i)+`<span class="tag">${i<3?'NHẬP MÔN':i<7?'THỰC HÀNH':'ỨNG DỤNG'}</span><h3>${articles[i][0]}</h3>`,'story')}
function tool(t){let i=catalog.indexOf(t);return link('tool/'+i,`<span class="tag">${groups[t[3]]}</span><h3>${t[0]}</h3><p>${t[2]}</p>${t[5]?'<span class="badge">Có bản miễn phí</span>':''}`,'tool')}
const icons=['✎','▧','▶','▤','▦','⇄'];
const steps=()=>'<div class="steps">'+[['Hiểu đúng về AI','Thử một lời nhắc từ thông báo của lớp.','read/0'],['Chọn một công cụ miễn phí','Soạn bản nháp đầu tiên bằng ChatGPT.','tool/0'],['Viết prompt theo 4 bước','Giao việc rõ và kiểm tra kết quả.','read/2']].map(([t,d,h],i)=>link(h,`<b>BƯỚC 0${i+1}</b><h3>${t}</h3><p>${d}</p>`,'step')).join('')+'</div>';
const form=(q='')=>`<form class="form" id="search"><input aria-label="Tìm công cụ và hướng dẫn" name="q" type="search" value="${esc(q)}" placeholder="Bạn muốn làm gì với AI?" required><button>Tìm kiếm</button></form>`;
function bonus(){return '<section class="cta"><span class="label">Tài liệu thực hành miễn phí</span><h2>50 câu lệnh AI dùng mỗi ngày</h2><p>Chọn một câu, thay phần trong ngoặc vuông bằng công việc của bạn và thử ngay.</p><a class="btn" download href="50-cau-lenh-AI.txt">Tải bộ 50 câu lệnh</a></section>'}
function home(){return `<section class="hero"><div><span class="label">AI Studio / Nhập môn</span><h1>Làm chủ AI<br><em>từ con số 0.</em></h1><p>Bắt đầu bằng việc bạn cần làm hôm nay, từ soạn một email đến tạo bộ slide đầu tiên.</p>${form()}<div class="tags">${['tạo slide','viết bài bán hàng','Make','MCP','Gmail'].map(x=>link('search/'+encodeURIComponent(x),x)).join('')}</div>${link('start','Xem lộ trình cho người mới','btn')}</div><aside class="demo"><span class="label">Một ví dụ trong bài học</span><p>“Viết lời nhắc từ lịch CLB, dưới 25 từ.”</p><hr><b>Hẹn bạn ở CLB sách!</b><p>15 giờ thứ Sáu, chúng mình gặp nhau ở phòng 2 nhé.</p></aside></section>`+section('Bạn muốn AI giúp việc gì?','<div class="choices">'+needs.map((n,i)=>link('need/'+i,`<span class="ico">${icons[i]}</span>${n}`,'tile')).join('')+'</div>')+section('Lộ trình nhập môn 3 bước',steps())+section('6 công cụ để bắt đầu',grid(catalog.slice(0,6).map(tool)))+section('Hướng dẫn thực hành',grid([4,5,6].map(story)),link('articles','Xem đủ 10 bài'))+`<section class="auto-banner"><div><span class="label">Chuyên mục Thực chiến mới</span><h2>Tự động hóa, Skill &amp; MCP</h2><p>Biến AI từ công cụ chat thành trợ lý làm việc thật: viết Prompt nâng cao, hiểu Skill &amp; MCP, tự động Rep Email, đọc Google Sheet, đẩy file lên Drive và checklist 6 bước làm luồng Make.com / n8n.</p></div>${link('automation','Mở góc thực chiến →','btn')}</section>`+bonus()}
const roles=[['Sinh viên','Ôn một chương trước buổi thảo luận.','Chọn một chương PDF, kiểm tra ba ý tóm tắt rồi tự trả lời năm câu hỏi không nhìn tài liệu.',[6,0,2],1],['Dân văn phòng','Từ ghi chú họp đến email và slide.','Tách người, việc, hạn thành bảng rồi dùng cùng bảng đó để soạn email và dàn ý thuyết trình.',[7,2,9],2],['Kinh doanh & Bán hàng','Từ phiếu sản phẩm đến bài đăng và tin nhắn.','Ghi dữ kiện thật, soạn bài giới thiệu rồi kiểm tra mọi cam kết trước khi gửi khách.',[8,4,9],3],['Làm nội dung','Từ ý tưởng đến một video ngắn.','Viết lời thoại, thiết kế ảnh bìa, dựng phụ đề rồi xem thử khi tắt tiếng.',[2,4,5],4]];
function start(){return back+'<h1>Bắt đầu tại đây</h1><p class="intro">Nếu chưa từng dùng AI, hãy thử ba bước này theo thứ tự. Bạn chỉ cần một thông báo ngắn để thực hành.</p>'+steps()+section('Đọc tiếp theo giai đoạn',[[0,1,2,9],[3,4,5,6],[7,8]].map((ids,i)=>`<div class="box"><h3>${['Hiểu biết','Thực hành','Ứng dụng'][i]}</h3>${ids.map(articleLink).join('')}</div>`).join(''))+'<div class="box"><h3>Muốn hiểu AI hoạt động bên trong?</h3><p>Học tiếp 12 bài Python, mô hình ngôn ngữ, RAG và AI Agent.</p><a href="khoa-hoc.html">Mở khóa kỹ thuật và tiến độ đã lưu</a> · <a href="khoa-hoc.html#refs">Tra thuật ngữ AI</a></div>'}
function read(i){const a=articles[i];return back+`<article class="paper">${cover(i)}<span class="label">Bài nền tảng ${i+1} / 10</span><h1>${a[0]}</h1><p>${a[1]}</p><h2>Chuẩn bị</h2><div class="sample">${a[2]}</div><h2>Làm từng bước</h2><ol>${a[3].map(t=>'<li>'+t+'</li>').join('')}</ol><h2>Kết quả mẫu</h2><p>${a[4]}</p><h2>Tự kiểm tra</h2><p>${a[5]}</p><hr>${link('prompts','Lấy prompt để thực hành')}${link('articles','Trở về 10 bài nền tảng')}</article>`}
function collection(i,isGroup){const selected=catalog.filter(t=>isGroup?t[3]===i:t[4].includes(i));const relevant=isGroup?[[0,2,3,8],[4],[5],[6,7],[1]][i]:articles.map((a,k)=>a[6].includes(i)?k:-1).filter(k=>k>=0);return back+`<h1>${(isGroup?groups:needs)[i]}</h1>`+section('Công cụ phù hợp',grid(selected.map(tool)))+section('Bài hướng dẫn',grid(relevant.map(story)))+((isGroup?i===4:i===5)?'<section class="box"><h3>'+automationGuide[0]+'</h3><p>'+automationGuide[1]+'</p>'+link('automation/make-n8n','Mở hướng dẫn thực hành Make & n8n (6 bước) + MCP →','btn')+'</section>':'')}
function prompts(k){const all=k===undefined;return back+'<h1>Thư viện Prompt</h1><p class="intro">50 mẫu theo công việc. Thay nội dung trong [ngoặc vuông] trước khi gửi cho AI.</p><div class="tags">'+link('prompts','Tất cả','chip')+packs.map((p,i)=>link('prompts/'+i,p[0],'chip')).join('')+'</div>'+packs.map((p,i)=>all||i===k?`<section class="box"><h2>${p[0]}</h2>${p[1].map((t,j)=>`<div class="prompt"><p>${t}</p><button data-copy="${i},${j}">Copy nhanh</button></div>`).join('')}</section>`:'').join('')+'<span id="msg" role="status"></span>'+bonus()}
function detail(i){const t=catalog[i],ids=[[2,3],[4],[5],[7],[3],[3],[4],[5],[5],[6],[6],[1],[1],[1]][i];return back+`<article class="paper"><span class="label">${groups[t[3]]}</span><h1>${t[0]}</h1><p>${t[2]}</p>${t[5]?'<span class="badge">Có bản miễn phí</span>':''}<h2>Thử việc đầu tiên</h2><p>${['Dán một thông báo ngắn rồi yêu cầu viết lời nhắc dưới 25 từ. So sánh giờ và địa điểm với bản gốc.','Chọn poster dọc, thêm ảnh sách và tiêu đề Ngày đọc sách. Xem thử trên màn hình điện thoại.','Nhập clip ngắn và thêm phụ đề. Kiểm tra chính tả trước khi xuất.','Nhập ba ý chính và tạo bản trình chiếu ba trang. Kiểm tra lại mọi con số.','Chọn một khái niệm đang học rồi yêu cầu ví dụ và câu hỏi tự kiểm.','Dán email nháp, yêu cầu rút còn ba câu và giữ đúng thời hạn.','Mô tả bìa sách với khoảng trống đặt tiêu đề; xem điều kiện gói trước khi tạo.','Chuẩn bị một ảnh tự chụp rồi mô tả một chuyển động máy đơn giản.','Thử một đoạn lời thoại tự viết; nghe và chỉnh ngắt câu.','Thêm một PDF, hỏi ba ý chính rồi mở trích dẫn để đối chiếu.','Hỏi một câu có thể kiểm chứng, mở hai đường dẫn nguồn và so dữ kiện.','Dùng biểu mẫu thử và gửi một bản ghi giả vào bảng tính.','Tạo kịch bản nối biểu mẫu thử với bảng tính, chạy một lượt trước khi bật.','Mô tả một trang giới thiệu CLB gồm lịch, hình ảnh và nút liên hệ.'][i]}</p>${external('https://'+t[1],'Mở '+t[0])}${t[5]?external(t[5],'Xem hạn mức và gói sử dụng'):''}<h2>Học cùng ví dụ</h2>${ids.map(articleLink).join('')}${i>=11?'<p>'+automationGuide[1]+'</p>':''}</article>`}
const keywords=['hiểu ai nhập môn','mảng nhu cầu','câu lệnh prompt','chatbot viết lách','tạo ảnh thiết kế poster','làm video phụ đề capcut','học tập podcast pdf','tạo slide powerpoint email excel văn phòng','viết bài bán hàng chăm sóc khách','bảo mật kiểm chứng'];
function search(q){let words=norm(q.trim()).split(/\s+/).filter(Boolean);const score=s=>words.filter(w=>norm(s).includes(w)).length;let found=[];function add(label,h,desc){const rank=score(label+' '+desc);if(rank)found.push([rank,label,h])}articles.forEach((a,i)=>add(a[0],'read/'+i,keywords[i]+' '+a[1]));catalog.forEach((t,i)=>add(t[0],'tool/'+i,t[2]));packs.forEach((p,i)=>p[1].forEach((v,j)=>add(v,'prompt/'+i+'/'+j,p[0])));[
  ['Tự động hóa: Viết Prompt nâng cao (System Prompt, Few-shot)','automation/prompt','prompt system user few-shot cau lenh nang cao'],
  ['Skill và MCP là gì? So sánh Workflow và AI Agent','automation/skill-mcp','skill mcp model context protocol ai agent usb-c'],
  ['Thực chiến: Rep Email, Đọc Google Sheet, Đẩy lên Drive','automation/tasks','rep email gmail doc google sheet day len drive tu dong hoa'],
  ['Hướng dẫn 6 bước tạo luồng tự động trên Make.com & n8n','automation/make-n8n','make n8n workflow checklist 6 buoc gmail draft google sheet']
].forEach(([l,h,d])=>add(l,h,d));
found.sort((a,b)=>b[0]-a[0]);return back+'<h1>Tìm kiếm</h1>'+form(q)+'<div class="box"><h2>Kết quả cho “'+esc(q)+'”</h2>'+(found.length?found.slice(0,15).map(x=>'<p>'+link(x[2],x[1])+'</p>').join(''):'<p>Chưa tìm thấy. Hãy thử “slide”, “video” hoặc “email”.</p>')+'</div>'}

const autoTabs=[
  ['prompt','1. Viết Prompt nâng cao'],
  ['skill-mcp','2. Skill & MCP'],
  ['tasks','3. Gmail · Sheet · Drive'],
  ['make-n8n','4. Thực hành Make & n8n (6 bước)']
];
function getCheckState(){try{return JSON.parse(localStorage.getItem('ai_studio_make_checks')||'{}')}catch{return{}}}
function saveCheckState(st){try{localStorage.setItem('ai_studio_make_checks',JSON.stringify(st))}catch{}}

function renderAutoTab(tab){
  if(tab==='skill-mcp'){
    return `<div class="two-col">
      <div class="box">
        <span class="tag">KỸ NĂNG ĐÓNG GÓI SẴN</span>
        <h3>Skill là gì?</h3>
        <p>Là một bộ hướng dẫn chuyên biệt (quy trình từng bước, quy tắc, tài liệu mẫu) được lưu sẵn cho AI. Thay vì lần nào cũng copy-paste prompt dài 2 trang, bạn đóng gói thành 1 <b>Skill</b> để AI tự kích hoạt đúng lúc.</p>
        <p><b>Ví dụ:</b> Skill báo giá, Skill tóm tắt biên bản họp, Skill kiểm duyệt nội dung bán hàng.</p>
      </div>
      <div class="box">
        <span class="tag">CỔNG USB-C CHO AI</span>
        <h3>MCP (Model Context Protocol) là gì?</h3>
        <p>MCP là chuẩn giao tiếp chung giúp AI cắm trực tiếp vào các công cụ thật (Gmail, Google Sheet, Google Drive, Notion...) mà không cần viết code kết nối phức tạp riêng cho từng phần mềm.</p>
        <p><b>Ví dụ:</b> Cài MCP Server cho Gmail &amp; Drive → ra lệnh trực tiếp bằng tiếng Việt để AI đọc file và soạn nháp email.</p>
      </div>
    </div>
    <div class="box">
      <h3>So sánh 2 hướng triển khai phổ biến</h3>
      <div class="table-wrap"><table class="compare-table">
        <thead><tr><th>Tiêu chí</th><th>Workflow tự động (Make, n8n, Zapier)</th><th>AI Agent kết nối MCP</th></tr></thead>
        <tbody>
          <tr><td><b>Cách chạy</b></td><td>Chạy ngầm 24/7 theo kịch bản cài sẵn (có sự kiện là tự chạy).</td><td>Bạn ra lệnh trực tiếp bằng tiếng Việt, AI tự gọi công cụ để làm.</td></tr>
          <tr><td><b>Phù hợp với</b></td><td>Việc lặp lại hằng ngày, cần độ ổn định tuyệt đối.</td><td>Việc linh hoạt, cần bạn kiểm soát hoặc hỏi đáp trực tiếp trên dữ liệu.</td></tr>
          <tr><td><b>Ví dụ thực tế</b></td><td>Mỗi sáng 8h tự quét Google Sheet, tạo bản nháp Gmail cho khách sắp hết hạn.</td><td>“Đọc file báo cáo trên Drive giúp tôi rồi tóm tắt 3 ý chính gửi sếp.”</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }
  if(tab==='tasks'){
    return `<div class="three-col">
      <div class="box">
        <span class="tag">TÁC VỤ 01</span>
        <h3>Rep Email tự động</h3>
        <p><b>1. Trigger:</b> Phát hiện email mới vào Gmail.<br><b>2. AI xử lý:</b> Đọc nội dung, đối chiếu bảng giá/FAQ để phân loại &amp; soạn câu trả lời.<br><b>3. An toàn:</b> Luôn cài <b>Create a Draft (Lưu bản nháp)</b> để duyệt trước; khi chuẩn 100% mới bật tự gửi.</p>
      </div>
      <div class="box">
        <span class="tag">TÁC VỤ 02</span>
        <h3>Đọc Google Sheet</h3>
        <p>Kết nối qua API (Make/n8n) hoặc Google Sheets MCP để quét danh sách khách sắp hết hạn mỗi sáng, tổng hợp doanh thu, hoặc tự điền đơn hàng mới từ tin nhắn vào đúng cột.</p>
      </div>
      <div class="box">
        <span class="tag">TÁC VỤ 03</span>
        <h3>Đẩy file lên Google Drive</h3>
        <p>Tự nhận hóa đơn PDF từ email hoặc báo cáo do AI tạo → tự đặt lại tên chuẩn (vd: <code>2026-12-02_BaoCao_KhachA.pdf</code>) → lưu đúng thư mục Drive và ghi link ngược về Google Sheet.</p>
      </div>
    </div>
    <div class="box">
      <span class="label">Kịch bản ghép đủ 5 mảnh ghép</span>
      <h3>Quy trình gửi báo giá tự động hoàn chỉnh</h3>
      <p><b>Đọc Google Sheet</b> (lấy tên khách &amp; bảng giá) → <b>Prompt + Skill báo giá</b> (AI tính toán &amp; soạn nội dung chuẩn văn phong) → <b>Đẩy lên Drive</b> (lưu file PDF vào thư mục Khách hàng) → <b>Rep Email</b> (đính kèm link/file và tạo sẵn bản nháp trong Gmail).</p>
      ${link('automation/make-n8n','Bắt đầu làm thử luồng 6 bước trên Make.com →','btn')}
    </div>`;
  }
  if(tab==='make-n8n'){
    const st=getCheckState();
    const doneCount=makeSteps.filter(s=>st[s.id]).length;
    const pct=Math.round((doneCount/makeSteps.length)*100);
    return `<div class="box">
      <div class="progress-head">
        <div><span class="label">Checklist thực hành Make.com</span><h3 style="margin-top:4px">Đọc Google Sheet → AI viết Email → Lưu nháp Gmail</h3></div>
        <div><b id="make-progress-text">Đã hoàn thành ${doneCount}/${makeSteps.length} bước (${pct}%)</b> <button type="button" id="reset-checks" style="margin-left:8px;font-size:13px;padding:5px 10px">Làm lại</button></div>
      </div>
      <div class="progress-bar"><div class="progress-fill" id="make-progress-fill" style="width:${pct}%"></div></div>
      ${makeSteps.map(s=>`<label class="check-item ${st[s.id]?'done':''}" data-step-wrap="${s.id}">
        <input type="checkbox" data-step="${s.id}" ${st[s.id]?'checked':''}>
        <div class="check-body">
          <span class="check-sub">${s.sub}</span>
          <h3>${s.title}</h3>
          <ul>${s.items.map(it=>`<li>${it}</li>`).join('')}</ul>
          ${s.prompt?`<div class="code-box">${esc(s.prompt)}</div><button type="button" class="copy-inline" data-copy-text="${esc(s.prompt)}">Copy câu lệnh mẫu Bước 3</button>`:''}
        </div>
      </label>`).join('')}
    </div>
    <div class="box">
      <span class="label">Chuyển sang n8n khi cần mở rộng</span>
      <h3>Bảng quy đổi Module Make.com ↔ Node trên n8n</h3>
      <p>Tư duy nối dữ liệu giống hệt 100%, chỉ đổi tên các khối:</p>
      <div class="table-wrap"><table class="compare-table">
        <thead><tr><th>Bước</th><th>Module trên Make.com</th><th>Node tương đương trên n8n</th></tr></thead>
        <tbody>${n8nMapping.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td><code>${r[2]}</code></td></tr>`).join('')}</tbody>
      </table></div>
      <p><b>Lời khuyên:</b> Làm 2–3 luồng đầu trên Make cho quen tư duy; khi chạy hàng nghìn lượt/tháng hoặc muốn dựng AI Agent kết nối MCP tự host để tiết kiệm chi phí, hãy chuyển sang n8n.</p>
    </div>`;
  }
  // Default tab: prompt
  const sysPrompt='SYSTEM PROMPT: Bạn là trợ lý chăm sóc khách hàng. Luật cố định: luôn xưng hô lịch sự, không tự bịa giá hoặc khuyến mãi ngoài bảng dữ liệu, trả lời dưới 100 từ.\nUSER PROMPT: Khách hỏi "Gói gia hạn 3 tháng còn ưu đãi không?" dựa trên bảng giá: [dán bảng giá].';
  const fewShot='Ví dụ 1: "App bị văng không đăng nhập được" → [Báo lỗi | Ưu tiên: Cao]\nVí dụ 2: "Cho mình xin bảng giá gói năm" → [Hỏi giá | Ưu tiên: Trung bình]\n---\nBây giờ phân loại tin nhắn mới: "[dán tin nhắn khách]"';
  return `<div class="three-col">
    <div class="box">
      <span class="tag">KỸ THUẬT 01</span>
      <h3>Công thức 4 yếu tố</h3>
      <p><b>Vai trò</b> (Bạn là chuyên gia...) + <b>Bối cảnh</b> (Tình huống/dữ liệu) + <b>Nhiệm vụ</b> (Làm chính xác việc gì) + <b>Định dạng</b> (Bảng, JSON, gạch đầu dòng, giới hạn số từ).</p>
    </div>
    <div class="box">
      <span class="tag">KỸ THUẬT 02</span>
      <h3>System vs. User Prompt</h3>
      <p>Khi làm tự động hóa, tách riêng <b>System Prompt</b> (luật chơi cố định) và <b>User Prompt</b> (dữ liệu thay đổi theo từng khách hàng/email) để AI không bị "lệch tông".</p>
    </div>
    <div class="box">
      <span class="tag">KỸ THUẬT 03</span>
      <h3>Few-shot Prompting</h3>
      <p>Thay vì giải thích dài dòng, đưa sẵn 2–3 ví dụ <i>“Đầu vào A → Đầu ra B”</i>. AI sẽ bắt chước đúng cấu trúc và văn phong bạn cần.</p>
    </div>
  </div>
  <div class="two-col">
    <div class="box">
      <h3>Mẫu tách System Prompt &amp; User Prompt</h3>
      <div class="code-box">${esc(sysPrompt)}</div>
      <button type="button" class="copy-inline" data-copy-text="${esc(sysPrompt)}">Copy mẫu System Prompt</button>
    </div>
    <div class="box">
      <h3>Mẫu Few-shot phân loại tin nhắn tự động</h3>
      <div class="code-box">${esc(fewShot)}</div>
      <button type="button" class="copy-inline" data-copy-text="${esc(fewShot)}">Copy mẫu Few-shot</button>
    </div>
  </div>
  <div class="box">
    <p>Muốn xem thêm 55 câu lệnh mẫu (đã bổ sung bộ Prompt cho Tự động hóa, AI Agent &amp; MCP)?</p>
    ${link('prompts/5','Mở bộ Prompt Tự động hóa & MCP','btn')} ${link('prompts','Xem toàn bộ thư viện Prompt','textlink')}
  </div>`;
}

function automation(tab){
  const valid=autoTabs.some(t=>t[0]===tab)?tab:'prompt';
  return back
    + '<span class="label">Chuyên mục Thực chiến</span>'
    + '<h1>Tự động hóa, Skill &amp; MCP</h1>'
    + '<p class="intro">Chuỗi nâng cấp hoàn chỉnh để biến AI từ công cụ hỏi đáp thành trợ lý biết đọc dữ liệu, soạn email và tự chạy theo quy trình.</p>'
    + '<div class="tabs" role="tablist">'
    + autoTabs.map(([id,label])=>`<a class="tab-btn ${id===valid?'active':''}" href="#automation/${id}">${label}</a>`).join('')
    + '</div>'
    + renderAutoTab(valid);
}

function route(){document.querySelector('#menu').open=false;let [h,v,j]=location.hash.slice(1).split('/');if(/^bai-\d+$/.test(h)||['path','refs'].includes(h)){location.replace('khoa-hoc.html#'+h);return}let i=/^\d+$/.test(v)?Number(v):-1;let html=home();if(h==='start')html=start();
if(h==='automation')html=automation(v);if(h==='articles')html=back+'<h1>10 bài nền tảng</h1>'+section('Hiểu biết, thực hành và ứng dụng',grid(articles.map((_,i)=>story(i))));if(h==='read'&&articles[i])html=read(i);if(h==='tool'&&catalog[i])html=detail(i);if(h==='group'&&groups[i]||h==='need'&&needs[i])html=collection(i,h==='group');if(h==='prompts')html=prompts(packs[i]?i:undefined);if(h==='prompt'&&packs[i]&&/^\d+$/.test(j)&&packs[i][1][j])html=prompts(i);if(h==='jobs')html=back+'<h1>Hướng dẫn theo nghề</h1>'+roles.map(([t,d,p,ids,k])=>`<section class="box"><span class="label">${t}</span><h2>${d}</h2><p>${p}</p>${ids.map(articleLink).join('')}${link('prompts/'+k,'Mở bộ prompt phù hợp','chip')}</section>`).join('');if(h==='tips')html=back+'<h1>Tin tức & Mẹo hay</h1>'+section('Tin từ nhà phát triển','<div class="box"><span class="label">25/08/2025 · Google</span><h3>NotebookLM mở rộng ngôn ngữ cho Video Overviews</h3><p>Google công bố bản tổng quan video hỗ trợ 80 ngôn ngữ, đồng thời mở rộng nội dung của bản tổng quan âm thanh.</p>'+external('https://blog.google/innovation-and-ai/models-and-research/google-labs/notebook-lm-audio-video-overviews-more-languages-longer-content/','Đọc thông báo gốc')+'</div>')+section('Tính năng đáng thử','<div class="box"><h3>Nghe lại tài liệu bằng Audio Overview</h3><p>Tạo bản tổng quan dạng hội thoại rồi đối chiếu các nhận định quan trọng với tài liệu gốc.</p>'+articleLink(6)+external('https://support.google.com/gemininotebook/answer/16212820','Hướng dẫn từ Google')+'</div><div class="box"><h3>Dùng Canva Free khi làm poster</h3><p>Chọn tài nguyên miễn phí và kiểm tra quyền truy cập AI của tài khoản trước khi tạo nhiều phiên bản.</p>'+articleLink(4)+external('https://www.canva.com/pricing/','Thông tin gói từ Canva')+'</div>')+section('Mẹo thực hành',grid([2,5,9].map(story)));if(h==='search'){let q;try{q=decodeURIComponent(v||'')}catch{q=''}html=search(q)}root.innerHTML=html;document.querySelector('#search')?.addEventListener('submit',e=>{e.preventDefault();let q=e.currentTarget.elements.q.value.trim();if(q)location.hash='search/'+encodeURIComponent(q)});window.scrollTo(0,0);if(h==='prompt')document.querySelector('[data-copy="'+i+','+Number(j)+'"]')?.scrollIntoView({block:'center'})}
root.addEventListener('click',async e=>{let b=e.target.closest('[data-copy]');if(!b)return;let [i,j]=b.dataset.copy.split(',');try{await navigator.clipboard.writeText(packs[i][1][j]);b.textContent='Đã sao chép'}catch{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Đã chọn · nhấn Ctrl/Cmd + C'}});document.addEventListener('click',e=>{if(!e.target.closest('#menu'))document.querySelector('#menu').open=false});window.addEventListener('hashchange',route);route();


root.addEventListener('click',async e=>{
  let btn=e.target.closest('[data-copy-text]');
  if(btn){
    e.preventDefault();
    let txt=btn.dataset.copyText;
    try{await navigator.clipboard.writeText(txt);btn.textContent='Đã sao chép ✓';}
    catch{btn.textContent='Hãy chọn và nhấn Ctrl+C';}
    return;
  }
  if(e.target.id==='reset-checks'){
    saveCheckState({});
    route();
  }
});
root.addEventListener('change',e=>{
  if(!e.target.matches('[data-step]'))return;
  let id=e.target.dataset.step;
  let st=getCheckState();
  st[id]=e.target.checked;
  saveCheckState(st);
  let wrap=e.target.closest('[data-step-wrap]');
  if(wrap)wrap.classList.toggle('done',e.target.checked);
  let doneCount=makeSteps.filter(s=>st[s.id]).length;
  let pct=Math.round((doneCount/makeSteps.length)*100);
  let txt=document.querySelector('#make-progress-text');
  let fill=document.querySelector('#make-progress-fill');
  if(txt)txt.textContent=`Đã hoàn thành ${doneCount}/${makeSteps.length} bước (${pct}%)`;
  if(fill)fill.style.width=pct+'%';
});
