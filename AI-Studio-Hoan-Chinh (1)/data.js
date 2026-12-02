const needs=['Viết lách','Tạo ảnh','Làm video','Học tập','Việc văn phòng','Tự động hóa'];
const groups=['Viết lách & Trợ lý','Hình ảnh & Thiết kế','Video & Âm thanh','Học tập & Văn phòng','Tự động hóa & Làm web'];
const catalog=[
['ChatGPT','chatgpt.com','Soạn bản nháp và sửa câu theo phản hồi của bạn.',0,[0,3,4],'https://chatgpt.com/pricing/'],
['Canva AI','canva.com','Tạo bố cục poster và phối chữ trên ảnh.',1,[1,4],'https://www.canva.com/pricing/'],
['CapCut','capcut.com','Dựng video ngắn và chỉnh phụ đề theo lời thoại.',2,[2],'https://www.capcut.com/pricing'],
['Gamma','gamma.app','Chuyển dàn ý thành bản trình chiếu để chỉnh sửa.',3,[3,4],'https://gamma.app/pricing'],
['Gemini','gemini.google.com','Giải thích một chủ đề và tạo câu hỏi luyện tập.',0,[0,3,4],'https://support.google.com/gemini/answer/16275805'],
['Claude','claude.ai','Biên tập văn bản theo giọng điệu và tiêu chí bạn đưa.',0,[0,4],'https://claude.com/pricing'],
['Midjourney','midjourney.com','Khám phá ý tưởng hình ảnh từ mô tả.',1,[1]],['Kling AI','klingai.com','Thử chuyển ý tưởng hình ảnh thành cảnh chuyển động.',2,[2]],['ElevenLabs','elevenlabs.io','Tạo lời đọc từ kịch bản có sẵn.',2,[2]],['NotebookLM','notebooklm.google.com','Đặt câu hỏi và nghe tổng quan từ tài liệu đã chọn.',3,[3,4]],['Perplexity','perplexity.ai','Tìm tài liệu tham khảo để đối chiếu thông tin.',3,[3,4]],['n8n','n8n.io','Nối các bước xử lý dữ liệu trong một quy trình.',4,[5]],['Make','make.com','Kết nối biểu mẫu và bảng tính bằng các bước trực quan.',4,[5]],['Lovable','lovable.dev','Dựng bản mẫu trang web từ mô tả bằng lời.',4,[5]]];
// title, introduction, example input, steps, sample outcome, check, needs
const articles=[
['AI là gì? Bắt đầu bằng một việc quen thuộc','AI có thể nhận ra mẫu trong dữ liệu và tạo một câu trả lời, hình ảnh hoặc gợi ý. Hãy thử một việc bạn đã biết đáp án để thấy cả khả năng lẫn giới hạn của nó.','Thông báo: CLB đọc sách họp lúc 15 giờ thứ Sáu tại phòng 2.',['Dán thông báo vào chatbot và yêu cầu viết một lời nhắc dưới 25 từ.','So bản nháp với ba dữ kiện: giờ, ngày và phòng.','Hỏi thêm ai phụ trách CLB. Nếu AI tự đưa ra tên, yêu cầu chỉ ra bằng chứng trong thông báo.'],'“Nhớ đến phòng 2 lúc 15 giờ thứ Sáu để sinh hoạt CLB đọc sách nhé!”','Bản đạt cần giữ đủ ba dữ kiện và nói rõ khi nguồn chưa nêu tên người phụ trách.',[0,3]],
['Bản đồ 10 mảng ứng dụng AI cho người mới','Chọn mảng theo sản phẩm bạn muốn cầm trên tay sau buổi học. Thử một việc nhỏ trước khi mở công cụ thứ hai.','Mục tiêu mẫu: giới thiệu một buổi sinh hoạt CLB cho học sinh.',['Viết lách → lời mời; dịch thuật → bản song ngữ; học tập → bộ câu hỏi; tìm kiếm → danh sách nguồn.','Hình ảnh → poster; video → clip giới thiệu; âm thanh → lời đọc; thuyết trình → bộ slide.','Phân tích dữ liệu → bảng tổng hợp; tự động hóa → luồng chuyển đăng ký sang bảng theo dõi. Chọn đúng một sản phẩm vừa sức.'],'Nếu đã có thông báo và cần ảnh đăng nhóm lớp, hãy chọn hình ảnh, mở mẫu poster và điền giờ, nơi, tên sự kiện.','Bạn có thể điền câu “Sau 15 phút tôi muốn có …” bằng một sản phẩm cụ thể.',[0,1,2,3,4,5]],
['Viết prompt theo công thức 4 bước','Prompt là lời giao việc cho AI. Bốn thành phần giúp bạn mô tả rõ một kết quả có thể kiểm tra.','Yêu cầu ban đầu: “Viết giúp mình một bài.”',['Vai trò: chọn góc nhìn phù hợp, ví dụ người phụ trách CLB. Bối cảnh: CLB sách họp 15 giờ thứ Sáu, phòng 2.','Nhiệm vụ: viết lời mời học sinh lớp 7 tham dự. Định dạng: hai câu, dưới 40 từ, giọng thân thiện.','Đọc bản nháp, đánh dấu chi tiết bị thêm hoặc thiếu. Yêu cầu sửa đúng điểm đó trong lượt kế tiếp.'],'“Bạn phụ trách CLB sách. Dựa trên lịch họp 15 giờ thứ Sáu ở phòng 2, viết lời mời cho lớp 7. Trả về hai câu dưới 40 từ.”','Đổi đối tượng thành phụ huynh rồi xem giọng điệu có đổi mà lịch họp vẫn chính xác hay không.',[0,3,4]],
['ChatGPT, Gemini hay Claude? Thử cùng một đề','Cả ba đều có thể viết và giải thích. Chọn theo kết quả trên công việc thật của bạn bằng một phép thử ngắn.','Dữ liệu: lớp có 26 bạn đăng ký, còn 4 chỗ, hạn đăng ký thứ Tư.',['Thử ChatGPT với việc soạn lời nhắc rồi yêu cầu rút xuống hai câu.','Thử Gemini với cùng đề và yêu cầu giải thích lý do chọn thông tin. Dùng Claude để thử biên tập theo giọng gần gũi.','Để so công bằng, gửi nguyên một prompt cho cả ba. Chấm từng bản theo ba tiêu chí: giữ số liệu, giữ thời hạn và đúng hai câu.'],'Bảng chấm gồm ba hàng tên công cụ và ba cột tiêu chí. Mỗi ô ghi đạt hoặc cần sửa, kèm một chi tiết minh chứng.','Chọn công cụ cần ít lượt sửa nhất cho đề của bạn. Kiểm tra hạn mức trên trang gói trước khi dùng thường xuyên.',[0,3,4]],
['Tạo poster đầu tiên bằng Canva AI','Bắt đầu với một poster chỉ có một thông điệp. Dùng AI để thử ý tưởng hình nền, sau đó tự đặt chữ để giữ chính tả.','Ngày đọc sách • 15 giờ thứ Sáu • Phòng 2.',['Mở Canva, chọn mẫu poster dọc. Nhập ba dòng thông tin từ ví dụ.','Nếu tài khoản có công cụ tạo ảnh, thử mô tả “sách mở trên bàn gỗ, ánh sáng tự nhiên, phần trên trống để đặt chữ”. Bạn cũng có thể chọn ảnh miễn phí trong thư viện.','Đặt tiêu đề lên vùng ít chi tiết, tăng tương phản rồi xuất PNG. Xem lại ảnh ở kích thước điện thoại.'],'Một ảnh dọc có tên sự kiện lớn, thời gian và địa điểm đọc được khi thu nhỏ.','Đọc lại từng dấu tiếng Việt, kiểm tra quyền dùng ảnh và biểu tượng gói trả phí trước khi xuất.',[1]],
['Dựng video ngắn và tạo phụ đề bằng CapCut','Thử với đoạn quay 15–30 giây có giọng nói rõ. Dành khoảng 5 phút cho bản nháp, rồi xem lại phụ đề trước khi đăng.','Lời thoại mẫu: “Hôm nay mình giới thiệu góc đọc sách mới của lớp.”',['Tạo dự án, nhập clip và chọn khung dọc 9:16. Cắt đoạn im lặng đầu và cuối.','Trong phần phụ đề, tìm Auto captions hoặc Phụ đề tự động, chọn tiếng Việt nếu có. Nếu tính năng yêu cầu gói trả phí, nhập lời thoại bằng công cụ văn bản.','Nghe từng câu, sửa tên riêng, ngắt dòng ngắn. Xuất bản nháp và xem lại khi tắt tiếng.'],'Một clip có hai cụm phụ đề: “Hôm nay mình giới thiệu” / “góc đọc sách mới của lớp”.','Kiểm tra thời điểm chữ xuất hiện và vùng chữ có che gương mặt hay không.',[2]],
['Tóm tắt PDF và tạo bản nghe với NotebookLM','Hãy thử trước với một chương ngắn bạn đã đọc. Khi quen việc kiểm nguồn, mới mở rộng sang tài liệu dài.','Dùng một PDF bạn có quyền sử dụng; chọn mục có tiêu đề và nội dung rõ.',['Tạo sổ tay, thêm PDF và đợi nguồn sẵn sàng. Hỏi “Tóm tắt mục này bằng ba ý; chỉ ra đoạn hỗ trợ từng ý”.','Mở trích dẫn, so con số và thuật ngữ với PDF. Nếu bản quét nhận sai chữ, dùng bản văn bản rõ hơn.','Trong phần Studio, chọn Audio Overview nếu tài khoản hỗ trợ. Nghe một đoạn, ghi lại một nhận định rồi tìm bằng chứng trong PDF.'],'Một bảng gồm ý chính, trích đoạn và vị trí trong tài liệu; kèm bản nghe để ôn tập.','Mỗi ý đều truy lại được nguồn. Kiểm tra hạn mức tệp và âm thanh của tài khoản trước khi tải tài liệu dài.',[3,4]],
['Quy trình văn phòng với 5 công cụ có bản miễn phí','Dùng cùng một bộ ghi chú giả lập để thử cả quy trình. Chọn bước tiết kiệm công nhất cho tuần này.','Họp dự án: Mai soạn thư mời trước thứ Ba. Nam chuẩn bị ba slide trước thứ Năm.',['Dùng ChatGPT để tách người, việc, hạn thành bảng. Dán vào Excel và kiểm tra từng hàng.','Dùng Claude soạn email nhắc việc từ bảng. Dùng Gemini rà lại email xem có tự thêm hạn hoặc đầu việc không.','Đưa dàn ý ba phần vào Gamma để tạo slide. Dùng Canva bố trí hình minh họa cho trang đầu.'],'Bảng có hai hàng đúng người và hạn; email giữ nguyên hai nhiệm vụ; slide có mục tiêu, tiến độ và việc tiếp theo.','Bấm giờ một lần làm tay và một lần dùng AI, tính cả thời gian sửa. Dùng dữ liệu đã ẩn danh khi thử.',[4,0]],
['Viết bài bán hàng và trả lời khách đúng thông tin','Tạo một phiếu dữ kiện sản phẩm và dùng lại cho bài đăng lẫn tin nhắn. Mọi lời hứa với khách cần có căn cứ.','Sổ A5, 80 trang, bìa xanh, 35.000 đồng. Chưa có thông tin phí vận chuyển.',['Yêu cầu AI viết bài bán hàng dưới 70 từ dựa đúng dữ kiện. Chọn một lợi ích suy ra trực tiếp như dễ ghi chú.','Đề nghị soạn hai tin trả lời: khi khách hỏi giá và khi khách hỏi phí giao hàng.','So từng câu với phiếu. Xóa nhận xét khách hàng, khuyến mãi hoặc cam kết mà nguồn chưa có.'],'“Dạ sổ A5 bìa xanh có 80 trang, giá 35.000 đồng. Bạn cho shop biết khu vực nhận để shop kiểm tra phí giao nhé.”','Giá và quy cách phải khớp; khi thiếu dữ kiện, có câu hỏi làm rõ.',[0,1]],
['5 sai lầm khi mới dùng AI và cách tự kiểm tra','Trước khi gửi dữ liệu hoặc chia sẻ kết quả, dành một phút rà lại năm điểm thường gặp.','Bạn muốn biến ghi chú họp thành thông báo cho nhóm.',['1. Tin ngay câu trả lời: mở nguồn gốc. 2. Giao việc quá rộng: nói rõ người đọc và kết quả cần nhận.','3. Dán dữ liệu nhạy cảm: thay tên, số điện thoại và mã khách bằng ký hiệu trước khi nhập. 4. Dùng ảnh chưa rõ quyền: chọn ảnh tự tạo hoặc có điều kiện sử dụng phù hợp.','5. Đăng bản nháp ngay: đọc lại ngày, số tiền và lời hứa. Để người có trách nhiệm duyệt thông báo trước khi gửi.'],'Bản thử chỉ ghi [người phụ trách], [đầu việc] và [hạn]. Thông tin thật được điền trong tài liệu nội bộ sau khi rà soát.','Bạn chỉ ra được nguồn của dữ kiện quan trọng và biết ai sẽ duyệt bản cuối.',[0,3,4]]];
const automationGuide=['Thử tự động hóa với ba dòng dữ liệu','Tạo biểu mẫu thử có hai trường “Tên việc” và “Hạn”. Trong Make hoặc n8n, chọn sự kiện có phản hồi mới làm điểm bắt đầu, rồi nối với thao tác thêm hàng vào bảng tính thử. Ánh xạ mỗi trường vào đúng cột. Gửi một phản hồi giả, kiểm tra chỉ có một hàng đúng dữ liệu rồi mới bật quy trình.'];
const packs=[
['Viết & giao tiếp',[
'Từ [thông báo], viết lời mời hai câu, giữ đúng ngày, giờ và nơi gặp.',
'Biên tập [bản nháp] thành email lịch sự cho [người nhận]. Giữ nguyên số liệu.',
'Viết lại [đoạn khó hiểu] cho người đọc lần đầu. Giải thích mỗi thuật ngữ bằng một ví dụ.',
'Đề xuất ba tiêu đề dưới 10 từ cho [bài viết], ghi rõ trọng tâm của từng tiêu đề.',
'Đối chiếu [hai bản nháp]. Liệt kê các dữ kiện thay đổi để tôi quyết định giữ bản nào.',
'Chuyển [ghi chú rời] thành đoạn giới thiệu 80 từ, hỏi lại nếu thiếu đối tượng đọc.',
'Đóng vai người đọc mới. Nêu ba câu hỏi còn bỏ ngỏ trong [bản hướng dẫn].',
'Rút [đoạn văn] xuống một nửa độ dài, giữ nguyên mọi ngày và điều kiện.',
'Chỉnh [tin nhắn] thành hai phiên bản: thân thiện cho bạn học và trang trọng cho giáo viên.',
'Dịch [lời mời] sang [ngôn ngữ]. Trả bảng hai cột để tôi đối chiếu từng câu.']],
['Học tập',[
'Dạy tôi [khái niệm] bằng ví dụ đời thường, sau đó hỏi một câu và chờ tôi trả lời.',
'Từ [chương sách], viết năm câu hỏi ôn tập. Đặt đáp án ở phần cuối.',
'Tóm tắt [tài liệu] trong ba ý, trích một câu làm bằng chứng cho mỗi ý.',
'Lập lịch ôn [chủ đề] trong 7 ngày, mỗi ngày 15 phút và có một bài tự kiểm.',
'Tôi học tiếng Anh trình độ [mức]. Đóng vai nhân viên quán cà phê, mỗi lượt hỏi một câu và chờ tôi.',
'Tạo sáu thẻ nhớ từ [ghi chú]. Mặt trước là câu hỏi, mặt sau có đáp án dưới 20 từ.',
'Phân tích lỗi trong [bài giải]. Chỉ gợi ý bước tiếp theo để tôi tự sửa.',
'So sánh [A] và [B] bằng ba tiêu chí, thêm một trường hợp dễ nhầm.',
'Từ [bản chép lời], tìm bốn từ mới và viết một câu ví dụ đơn giản cho mỗi từ.',
'Dựa trên [bài làm] và [tiêu chí], chỉ một điểm tốt và một việc tôi nên sửa trước.']],
['Văn phòng',[
'Từ [ghi chú họp], lập bảng việc, người phụ trách và thời hạn. Điền “chưa rõ” khi thiếu.',
'Tạo dàn ý 5 slide từ [báo cáo]. Mỗi slide có một thông điệp và một bằng chứng.',
'Soạn email nhắc [đầu việc] với hạn [ngày], giọng lịch sự và một lời đề nghị phản hồi.',
'Dựa trên [tên cột Excel], gợi ý công thức tính [đại lượng]. Minh họa trên một hàng mẫu.',
'Nhóm [danh sách việc] theo hạn đã nêu. Tách các việc thiếu thời hạn để tôi bổ sung.',
'Chuyển [quy trình] thành danh sách kiểm, mỗi dòng bắt đầu bằng động từ.',
'Từ [bảng số liệu], viết ba nhận xét có kèm số liệu gốc. Đánh dấu điều chưa đủ cơ sở.',
'Đọc [lịch họp] và chỉ ra các khoảng trùng. Đề xuất hai cách điều chỉnh.',
'Viết phần mở đầu 45 giây cho [bài thuyết trình] trước [đối tượng].',
'Từ [bản cập nhật tuần], lập báo cáo gồm đã xong, đang làm và cần hỗ trợ.']],
['Kinh doanh & bán hàng',[
'Viết bài bán hàng dưới 70 từ từ [phiếu sản phẩm]. Chỉ dùng lợi ích có căn cứ.',
'Từ [quy định đổi trả], soạn ba câu trả lời ngắn cho khách lần đầu mua.',
'Viết tin nhắn hỏi lại khi khách thiếu [thông tin]. Chỉ hỏi chi tiết cần cho đơn.',
'Đề xuất năm câu hỏi khách có thể hỏi về [sản phẩm]. Đánh dấu câu thiếu dữ kiện.',
'Chuyển [thông số] thành bảng tính năng và lợi ích, ghi rõ giả định cần xác nhận.',
'Từ [nội dung khuyến mãi], viết thông báo có đủ thời gian và điều kiện áp dụng.',
'Soạn lời cảm ơn cho khách đã mua [sản phẩm], kèm một câu hỏi về trải nghiệm.',
'Phân nhóm [phản hồi đã ẩn danh] theo vấn đề. Trích ý thật, tránh tạo đánh giá mới.',
'Lập kế hoạch ba bài giới thiệu [sản phẩm] trong tuần, mỗi bài một góc nhìn.',
'Kiểm tra [bài quảng cáo] so với [phiếu dữ kiện]. Liệt kê từng lời hứa chưa được chứng minh.']],
['Sáng tạo & tự động hóa',[
'Viết kịch bản video 20 giây về [chủ đề], chia cột thời gian, hình ảnh và lời thoại.',
'Từ [ý tưởng], viết prompt tạo ảnh dọc, mô tả chủ thể, ánh sáng và khoảng trống đặt chữ.',
'Chia [lời thoại] thành phụ đề ngắn, mỗi dòng tối đa tám từ và giữ đúng nghĩa.',
'Đề xuất ba bố cục poster cho [sự kiện]. Ghi vị trí tiêu đề, ảnh và thời gian.',
'Viết lời đọc 30 giây cho [clip], đánh dấu vị trí ngắt hơi.',
'Vẽ quy trình bằng chữ từ [biểu mẫu] tới [bảng tính], chỉ ra dữ liệu vào và ra từng bước.',
'Từ [các trường biểu mẫu], lập bảng ánh xạ sang [tên cột đích]. Đánh dấu trường thiếu.',
'Đề xuất ba ca thử cho [quy trình]: dữ liệu đủ, thiếu một trường và gửi trùng.',
'Viết mô tả trang web cho [nhóm người dùng], gồm mục tiêu, ba khối nội dung và hành động chính.',
'Từ [bài đăng], tạo một phiên bản video và một phiên bản slide. Giữ nguyên thông tin nguồn.']]];


// === Bổ sung bộ Prompt & Dữ liệu Thực chiến Tự động hóa, Skill & MCP ===
packs.push(['Tự động hóa, AI Agent & MCP',[
'Bạn là trợ lý chăm sóc khách hàng chuyên nghiệp, giọng văn thân thiện và ngắn gọn (dưới 120 từ). Hãy viết nội dung email gửi cho khách hàng có tên [Ten] dựa trên ghi chú nhu cầu: [Ghi_Chu]. Chỉ xuất phần thân bài, không viết dòng Tiêu đề.',
'SYSTEM PROMPT: Bạn là trợ lý báo giá của [Tên thương hiệu]. Luật cố định: (1) Chỉ dùng giá từ bảng dữ liệu được cấp, tuyệt đối không tự bịa số liệu; (2) Nếu thiếu thông tin, hỏi lại tối đa 2 câu ngắn; (3) Luôn kết thúc bằng một đề nghị hỗ trợ tiếp.',
'Phân loại [Nội dung email khách hàng] vào đúng 1 trong 4 nhóm: Hỏi giá, Báo lỗi, Yêu cầu gia hạn, Spam. Trả về đúng định dạng JSON gồm 3 khóa: category, urgency (cao/trung bình/thấp), summary (tóm tắt dưới 20 từ).',
'Từ [Dữ liệu đơn hàng thô], trích xuất thành JSON gồm: customer_name, email, service, amount, due_date (định dạng YYYY-MM-DD). Nếu thiếu trường nào hãy để giá trị null để luồng Make/n8n dễ kiểm tra.',
'Đề xuất quy tắc đặt tên file chuẩn cho thư mục Google Drive theo mẫu YYYY-MM-DD_[LoaiTaiLieu]_[TenKhach].[ext] dựa trên [Mô tả tệp đính kèm], đồng thời gợi ý tên thư mục con phù hợp.'
]]);

const makeSteps=[
  {
    id:'m1',
    sub:'Chuẩn bị 5 phút',
    title:'Bước 1: Tạo Google Sheet, tài khoản Make.com và API Key AI',
    items:[
      'Tạo file Google Sheet tên <b>Danh_Sach_Khach_Hang</b> gồm 4 cột ở dòng 1: <code>Ten</code> | <code>Email</code> | <code>Ghi_Chu</code> | <code>Trang_Thai</code>.',
      'Điền thử 1–2 dòng mẫu (nhập chính email của bạn để test, để trống cột <code>Trang_Thai</code>).',
      'Đăng ký miễn phí tại <b>make.com</b> (1.000 lượt chạy/tháng) và lấy API Key miễn phí tại <b>Google AI Studio</b> (Gemini) hoặc OpenAI.'
    ]
  },
  {
    id:'m2',
    sub:'Chỉ lấy các dòng chưa soạn',
    title:'Bước 2: Tạo kịch bản mới & kết nối Google Sheets (Search Rows)',
    items:[
      'Trong Make, bấm <b>Create a new scenario</b> → bấm dấu <b>+</b> chọn <b>Google Sheets</b> → <b>Search Rows</b>.',
      'Đăng nhập tài khoản Google, chọn file <code>Danh_Sach_Khach_Hang</code> và trang tính <code>Sheet1</code>.',
      'Ở mục <b>Filter</b>: chọn cột <code>Trang_Thai</code> → điều kiện <b>Does not exist</b> (đang để trống) và đặt <b>Limit = 2</b> để test.'
    ]
  },
  {
    id:'m3',
    sub:'Dùng Gemini AI hoặc OpenAI',
    title:'Bước 3: Thêm bước AI để tự viết nội dung email cá nhân hóa',
    items:[
      'Bấm dấu <b>+</b> bên phải Google Sheets, chọn <b>Google Gemini AI (Create a Completion)</b> hoặc <b>OpenAI</b> và dán API Key.',
      'Chọn model nhanh & tiết kiệm (như <code>gemini-2.5-flash</code> hoặc <code>gpt-4o-mini</code>).',
      'Dán câu lệnh mẫu bên dưới vào ô Prompt và bấm chọn thẻ dữ liệu màu xanh <code>[Ten]</code>, <code>[Ghi_Chu]</code> từ bước Google Sheets:'
    ],
    prompt:'Bạn là trợ lý chăm sóc khách hàng chuyên nghiệp, giọng văn thân thiện và ngắn gọn (dưới 120 từ).\nHãy viết nội dung email gửi cho khách hàng có tên: [chọn thẻ Ten]\nDựa trên ghi chú/nhu cầu sau: [chọn thẻ Ghi_Chu]\nChỉ xuất ra phần nội dung thân bài email, không viết dòng Tiêu đề (Subject).'
  },
  {
    id:'m4',
    sub:'An toàn cho người mới — luôn duyệt trước khi gửi',
    title:'Bước 4: Nối với Gmail để lưu sẵn bản nháp (Create a Draft)',
    items:[
      'Bấm dấu <b>+</b> bên phải bước AI, chọn <b>Gmail</b> → <b>Create a Draft</b>.',
      'Thiết lập: <b>Folder</b> = <code>Drafts</code>, <b>To</b> = thẻ <code>[Email]</code>, <b>Subject</b> = <code>Chào [Ten], gửi bạn thông tin tư vấn</code>.',
      'Ô <b>Content</b>: chọn thẻ kết quả văn bản (<code>Result</code> / <code>Text</code>) trả về từ bước AI.'
    ]
  },
  {
    id:'m5',
    sub:'Tránh tạo trùng bản nháp ở lần chạy sau',
    title:'Bước 5: Cập nhật lại trạng thái lên Google Sheet (Update a Row)',
    items:[
      'Bấm dấu <b>+</b> bên phải Gmail, chọn <b>Google Sheets</b> → <b>Update a Row</b>, chọn lại đúng file và <code>Sheet1</code>.',
      'Tại <b>Row number</b>: chọn thẻ <code>Row number</code> từ bước Google Sheets đầu tiên.',
      'Ở ô <code>Trang_Thai</code>, nhập chữ <code>Đã soạn nháp</code> rồi bấm <b>OK</b>.'
    ]
  },
  {
    id:'m6',
    sub:'Kiểm tra & bật tự động',
    title:'Bước 6: Chạy thử (Run once) và bật lịch chạy tự động',
    items:[
      'Bấm <b>Run once</b> ở góc dưới bên trái. Khi cả 4 vòng tròn hiện tích xanh, mở Gmail mục <b>Bản nháp</b> và kiểm tra Google Sheet.',
      'Khi đã ưng ý, tăng <b>Limit</b> ở Bước 2 lên <code>20</code>, bấm biểu tượng đồng hồ đặt lịch (ví dụ 8:00 mỗi sáng) và gạt <b>Scheduling → ON</b>.'
    ]
  }
];

const n8nMapping=[
  ['Kích hoạt theo lịch','Scheduling (biểu tượng đồng hồ)','Schedule Trigger (hoặc Manual Trigger khi test)'],
  ['Đọc bảng tính','Google Sheets – Search Rows','Google Sheets (Operation: Get Row(s) in Sheet)'],
  ['Gọi AI viết nội dung','Google Gemini AI / OpenAI','Basic LLM Chain hoặc AI Agent nối Gemini/OpenAI'],
  ['Tạo bản nháp email','Gmail – Create a Draft','Gmail (Resource: Draft, Operation: Create)'],
  ['Cập nhật trạng thái','Google Sheets – Update a Row','Google Sheets (Operation: Update Row in Sheet)']
];
