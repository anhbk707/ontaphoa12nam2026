// src/data/huuCo.ts
import type { ChapterData } from '../types';

export const huuCo: ChapterData = {
  id: 'huu-co-full-12-trang',
  title: 'TỔNG ÔN TẬP LÝ THUYẾT HOÁ HỮU CƠ 12',
  partTitle: 'Phần 1: Khái niệm - Vật lý - Ứng dụng - Danh pháp',
  questions: [
    // --- I. CÁC KHÁI NIỆM CƠ BẢN (Trang 1) ---
    {
      id: 1,
      sentence: 'Khi thay nhóm -OH ở nhóm carboxyl (-COOH) của carboxylic acid bằng nhóm -OR’ thì được ___. [cite: 1, 77]',
      answers: ['ester']
    },
    {
      id: 2,
      sentence: 'Ester ___ đều có công thức chung là RCOOR’, trong đó R là H hoặc gốc hydrocarbon, R’ là gốc hydrocarbon. [cite: 2, 78]',
      answers: ['đơn chức']
    },
    {
      id: 3,
      sentence: 'Acid béo là ___ đơn chức, mạch carbon dài (12-24C), không phân nhánh và số C chẵn. [cite: 3, 4, 79]',
      answers: ['monocarboxylic acid']
    },
    {
      id: 4,
      sentence: 'Lipid là các hợp chất ___ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi không phân cực. [cite: 5, 80]',
      answers: ['hữu cơ']
    },
    {
      id: 5,
      sentence: 'Chất béo là ___ của glycerol với acid béo. [cite: 6, 81]',
      answers: ['triester']
    },
    {
      id: 6,
      sentence: 'Xà phòng là ___ muối sodium hoặc potassium của các acid béo và các chất phụ gia. [cite: 7, 82]',
      answers: ['hỗn hợp']
    },
    {
      id: 7,
      sentence: 'Chất giặt rửa tổng hợp là các chất được ___ hoá học. [cite: 8, 83]',
      answers: ['tổng hợp']
    },
    {
      id: 8,
      sentence: 'Chất giặt rửa tự nhiên có sẵn trong ___ như nước quả bò hòn, bồ kết. Thành phần quan trọng là ___. [cite: 10, 11, 85, 86]',
      answers: ['thiên nhiên', 'saponin']
    },
    {
      id: 9,
      sentence: 'Carbohydrate là những hợp chất hữu cơ ___, có công thức chung là Cn(H2O)m. [cite: 12, 87]',
      answers: ['tạp chức']
    },
    {
      id: 10,
      sentence: 'Amine là dẫn xuất của ___, thay thế nguyên tử H bằng gốc hydrocarbon. [cite: 13, 88]',
      answers: ['ammonia']
    },
    {
      id: 11,
      sentence: 'Amino acid là hợp chất hữu cơ tạp chức, chứa đồng thời nhóm ___ và nhóm carboxyl (-COOH). [cite: 14, 15, 89, 90]',
      answers: ['amino']
    },
    {
      id: 12,
      sentence: 'Peptide cấu tạo từ các ___ liên kết qua liên kết peptide (-CO-NH-). [cite: 17, 18, 92, 93]',
      answers: ['đơn vị α-amino acid']
    },
    {
      id: 13,
      sentence: 'Monomer là những ___ nhỏ, ___ với nhau để tạo nên polymer. [cite: 20, 94, 95]',
      answers: ['phân tử', 'phản ứng']
    },

    // --- II. TÍNH CHẤT VẬT LÍ (Trang 1, 2) ---
    {
      id: 14,
      sentence: 'Ester có nhiệt độ sôi ___ hơn nhiều so với alcohol và carboxylic acid cùng phân tử khối. [cite: 21, 95]',
      answers: ['thấp']
    },
    {
      id: 15,
      sentence: 'Ester ___ nhẹ hơn nước và ___ trong nước. [cite: 23, 96]',
      answers: ['thường', 'ít tan']
    },
    {
      id: 16,
      sentence: 'Ethyl propionate và ethyl butyrate có mùi ___, isoamyl acetate có mùi ___. [cite: 25, 98]',
      answers: ['dứa chín', 'chuối chín']
    },
    {
      id: 17,
      sentence: 'Chất béo ___ nhẹ và ___ trong nước, dễ tan trong dung môi hữu cơ. [cite: 26, 99]',
      answers: ['thường', 'không tan']
    },
    {
      id: 18,
      sentence: 'Saccharose có nhiều nhất trong ___, củ cải đường và hoa thốt nốt. [cite: 30, 102]',
      answers: ['cây mía']
    },
    {
      id: 19,
      sentence: 'Tinh bột là chất rắn, màu trắng, không tan trong nước lạnh, tạo thành ___ trong nước nóng. [cite: 33, 103]',
      answers: ['hồ tinh bột']
    },
    {
      id: 20,
      sentence: 'Cellulose có dạng ___, không tan trong nước hoặc các dung môi hữu cơ thông thường. [cite: 34, 104]',
      answers: ['sợi']
    },
    {
      id: 21,
      sentence: 'Methylamine, ethylamine, dimethylamine và trimethylamine là những chất ___, mùi tanh cá. [cite: 37, 107]',
      answers: ['khí']
    },
    {
      id: 22,
      sentence: 'Polymer ___ khi đun nóng gọi là polymer nhiệt dẻo, bị ___ bởi nhiệt gọi là polymer nhiệt rắn. [cite: 45, 46, 115, 116]',
      answers: ['bị nóng chảy', 'phân huỷ']
    },

    // --- III. ỨNG DỤNG (Trang 3) ---
    {
      id: 23,
      sentence: 'Acid béo omega-3 và omega-6 là các acid béo ___ với liên kết đôi ở vị trí số 3 và 6. [cite: 55, 56, 123, 124]',
      answers: ['không no']
    },
    {
      id: 24,
      sentence: 'Aniline là nguyên liệu tổng hợp phẩm nhuộm, dược phẩm như ___ và polymer. [cite: 60, 128]',
      answers: ['paracetamol']
    },// --- PHẦN TIẾP THEO: TÍNH CHẤT HOÁ HỌC & ĐỒNG PHÂN (Trang 4 - 12) ---
    {
      id: 25,
      sentence: 'Phản ứng thuỷ phân ester trong môi trường acid là phản ứng ___, còn trong môi trường kiềm là phản ứng ___ (một chiều). [cite: 70]',
      answers: ['thuận nghịch', 'xà phòng hoá']
    },
    {
      id: 26,
      sentence: 'Ester của formic acid (HCOOR’) có khả năng tham gia phản ứng ___ vì trong phân tử còn nhóm -CHO. [cite: 70]',
      answers: ['tráng bạc']
    },
    {
      id: 27,
      sentence: 'Để chuyển hoá chất béo lỏng (không no) thành chất béo rắn (no), người ta dùng phản ứng cộng ___ với xúc tác Ni, t°. [cite: 70]',
      answers: ['hydrogen']
    },
    {
      id: 28,
      sentence: 'Glucose và fructose đều phản ứng với ___ tạo thành sorbitol. [cite: 71]',
      answers: ['H2']
    },
    {
      id: 29,
      sentence: 'Saccharose, tinh bột và cellulose đều tham gia phản ứng ___ trong môi trường acid (H+) hoặc nhờ enzyme. [cite: 71]',
      answers: ['thuỷ phân']
    },
    {
      id: 30,
      sentence: 'Hồ tinh bột tạo thành hợp chất màu ___ khi tiếp xúc với iodine. [cite: 71]',
      answers: ['xanh tím']
    },
    {
      id: 31,
      sentence: 'Cellulose tác dụng với HNO3 đặc (xúc tác H2SO4 đặc) tạo thành ___ dùng làm thuốc súng không khói. [cite: 71]',
      answers: ['cellulose trinitrate']
    },
    {
      id: 32,
      sentence: 'Amine có tính ___ do nguyên tử nitrogen còn cặp electron chưa liên kết. [cite: 73]',
      answers: ['base']
    },
    {
      id: 33,
      sentence: 'Aniline tác dụng với nước bromine tạo thành ___ màu trắng. [cite: 73]',
      answers: ['kết tủa']
    },
    {
      id: 34,
      sentence: 'Các peptide có từ 2 liên kết peptide (tripeptide) trở lên phản ứng với Cu(OH)2 tạo hợp chất màu ___. [cite: 73]',
      answers: ['tím']
    },
    {
      id: 35,
      sentence: 'Polyethylene (PE) được điều chế bằng phản ứng ___ từ ethylene. [cite: 75]',
      answers: ['trùng hợp']
    },
    {
      id: 36,
      sentence: 'Nylon-6,6 được điều chế bằng phản ứng ___ giữa hexamethylenediamine và adipic acid. [cite: 75]',
      answers: ['trùng ngưng']
    },
    {
      id: 37,
      sentence: 'Ester đơn chức, mạch hở có công thức phân tử C3H6O2 có ___ đồng phân cấu tạo. [cite: 68]',
      answers: ['2']
    },
    {
      id: 38,
      sentence: 'Ester đơn chức chứa vòng benzene có công thức C8H8O2 có tổng cộng ___ đồng phân cấu tạo. [cite: 68]',
      answers: ['6']
    },
    {
      id: 39,
      sentence: 'Amine có công thức phân tử C3H9N có ___ đồng phân, trong đó có 2 amine bậc một. [cite: 69]',
      answers: ['4']
    },
    {
      id: 40,
      sentence: 'Phản ứng thủy phân polymer làm ___ mạch polymer, ví dụ như thủy phân tinh bột hoặc peptide. [cite: 75]',
      answers: ['cắt']
    },
    {
      id: 41,
      sentence: 'Phản ứng lưu hóa cao su tạo cầu nối disunfua (-S-S-) giữa các mạch giúp ___ mạch polymer. [cite: 75]',
      answers: ['tăng']
    },
    {
      id: 42,
      sentence: 'Phương pháp chính để điều chế cao su buna là phản ứng ___ buta-1,3-diene. [cite: 75]',
      answers: ['trùng hợp']
    },
    {
      id: 43,
      sentence: 'Triglyceride là triester của glycerol với các acid béo, gọi chung là ___.',
      answers: ['chất béo']
    },
    {
      id: 44,
      sentence: 'Phản ứng của ester với dung dịch kiềm nóng được gọi là phản ứng ___.',
      answers: ['xà phòng hoá']
    },
    {
      id: 45,
      sentence: 'Glucose là hợp chất ___ đơn giản, có nhóm aldehyde và 5 nhóm hydroxyl.',
      answers: ['monosaccharide']
    },
    {
      id: 46,
      sentence: 'Ở dạng mạch vòng, glucose có hai dạng là ___ và ___.',
      answers: ['α-glucose', 'β-glucose']
    },
    {
      id: 47,
      sentence: 'Disaccharide gồm hai đơn vị monosaccharide liên kết qua cầu nối ___.',
      answers: ['glycoside']
    },
    {
      id: 48,
      sentence: 'Amylose có cấu trúc ___ không phân nhánh, xoắn lại thành hình lò xo.',
      answers: ['mạch dài']
    },
    {
      id: 49,
      sentence: 'Amylopectin có cấu trúc ___ phân nhánh.',
      answers: ['mạch']
    },
    {
      id: 50,
      sentence: 'Bậc của amine được tính bằng số gốc ___ liên kết với nguyên tử nitrogen.',
      answers: ['hydrocarbon']
    },
    {
      id: 51,
      sentence: 'Amino acid là những hợp chất có tính chất ___, vừa tác dụng với acid vừa tác dụng với base.',
      answers: ['lưỡng tính']
    },
    {
      id: 52,
      sentence: 'Protein được phân thành hai loại chính là protein ___ và protein ___.',
      answers: ['dạng sợi', 'dạng cầu']
    },
    {
      id: 53,
      sentence: 'Phản ứng làm mất màu nước bromine của aniline tạo ra kết tủa trắng ___.',
      answers: ['2,4,6-tribromoaniline']
    },
    {
      id: 54,
      sentence: 'Polymer được điều chế từ các monomer bằng phản ứng ___ hoặc trùng ngưng.',
      answers: ['trùng hợp']
    },
    {
      id: 55,
      sentence: 'Tơ nilon-6,6 thuộc loại tơ ___ vì có chứa nhóm -CO-NH- trong mạch.',
      answers: ['polyamide']
    },
    {
      id: 56,
      sentence: 'Cao su thiên nhiên có thành phần chính là polymer của ___.',
      answers: ['isoprene']
    },
    {
      id: 57,
      sentence: 'Trong mật ong, fructose chiếm khoảng ___ theo khối lượng.',
      answers: ['40%']
    },
    {
      id: 58,
      sentence: 'Glucose là hợp chất ___ vì trong phân tử có nhóm aldehyde (-CHO) và nhiều nhóm hydroxyl (-OH).',
      answers: ['tạp chức']
    },
    {
      id: 59,
      sentence: 'Saccharose còn được gọi là đường ___, đường củ cải hoặc đường thốt nốt.',
      answers: ['mía']
    },
    {
      id: 60,
      sentence: 'Tinh bột gồm hai thành phần là amylose (mạch ___) và amylopectin (mạch ___).',
      answers: ['không phân nhánh', 'phân nhánh']
    },
    {
      id: 61,
      sentence: 'Cellulose được cấu tạo bởi các mắt xích ___ liên kết với nhau qua liên kết β-1,4-glycoside.',
      answers: ['β-glucose']
    },
    {
      id: 62,
      sentence: 'Amine bậc một có nhóm chức là ___, amine bậc hai có nhóm chức là ___.',
      answers: ['-NH2', '-NH-']
    },
    {
      id: 63,
      sentence: 'Để rửa sạch ống nghiệm có dính aniline, người ta dùng dung dịch ___ sau đó rửa lại bằng nước.',
      answers: ['HCl']
    },
    {
      id: 64,
      sentence: 'Ở trạng thái kết tinh, các amino acid tồn tại dưới dạng ___ nên có nhiệt độ nóng chảy cao.',
      answers: ['ion lưỡng cực']
    },
    {
      id: 65,
      sentence: 'Liên kết peptide là liên kết giữa nhóm ___ và nhóm ___ giữa hai đơn vị α-amino acid.',
      answers: ['-CO-', '-NH-']
    },
    {
      id: 66,
      sentence: 'Protein bị ___ bởi nhiệt độ, acid, base hoặc các ion kim loại nặng.',
      answers: ['đông tụ']
    },
    {
      id: 67,
      sentence: 'Enzyme có bản chất là ___, có tính chọn lọc và hiệu quả xúc tác rất cao.',
      answers: ['protein']
    },
    {
      id: 68,
      sentence: 'Tơ ___ được sản xuất từ cellulose và acetic anhydride.',
      answers: ['cellulose acetate']
    },
    {
      id: 69,
      sentence: 'Cao su SBR là sản phẩm đồng trùng hợp giữa ___ và styrene.',
      answers: ['buta-1,3-diene']
    },
    {
      id: 70,
      sentence: 'Polymer có cấu trúc ___ không nóng chảy mà bị phân huỷ khi đun nóng.',
      answers: ['mạng lưới không gian']
    },
    {
      id: 71,
      sentence: 'Khi đốt cháy hoàn toàn ester đơn chức, mạch hở, ta luôn thu được số mol ___ bằng số mol ___ .',
      answers: ['CO2', 'H2O']
    },
    {
      id: 72,
      sentence: 'Phản ứng tráng bạc của glucose tạo ra lớp kim loại ___ sáng bóng bám vào thành ống nghiệm.',
      answers: ['Ag']
    },
    {
      id: 73,
      sentence: 'Trong phản ứng với dung dịch bromine, glucose đóng vai trò là chất ___ .',
      answers: ['khử']
    },
    {
      id: 74,
      sentence: 'Khi cho cellulose tác dụng với hỗn hợp HNO3/H2SO4 đặc, thu được cellulose trinitrate dùng làm ___ .',
      answers: ['thuốc súng không khói']
    },
    {
      id: 75,
      sentence: 'Lực base của các amine giảm dần theo thứ tự: Amine béo > ___ > Amine thơm.',
      answers: ['ammonia']
    },
    {
      id: 76,
      sentence: 'Dung dịch ___ làm quỳ tím chuyển sang màu xanh, còn ___ không làm đổi màu quỳ tím.',
      answers: ['lysine', 'alanine']
    },
    {
      id: 77,
      sentence: 'Phản ứng thủy phân peptide trong môi trường acid tạo ra các ___ .',
      answers: ['muối của amino acid']
    },
    {
      id: 78,
      sentence: 'Sợi bông, len, tơ tằm là các loại tơ ___ .',
      answers: ['thiên nhiên']
    },
    {
      id: 79,
      sentence: 'Tơ visco và tơ cellulose acetate thuộc loại tơ ___ (hoặc tơ bán tổng hợp).',
      answers: ['nhân tạo']
    },
    {
      id: 80,
      sentence: 'Cao su buna-N được điều chế bằng cách đồng trùng hợp buta-1,3-diene và ___ .',
      answers: ['acrylonitrile']
    },
    {
      id: 81,
      sentence: 'Sản phẩm của phản ứng thủy phân hoàn toàn tinh bột là ___ .',
      answers: ['glucose']
    },
    {
      id: 82,
      sentence: 'Phản ứng cộng hydrogen vào chất béo lỏng cần điều kiện nhiệt độ và xúc tác là ___ .',
      answers: ['Ni']
    },
    {
      id: 83,
      sentence: 'Ở nhiệt độ thường, Cu(OH)2 tan trong dung dịch ___ tạo thành dung dịch màu xanh lam.',
      answers: ['glucose']
    },
    {
      id: 84,
      sentence: 'Tên gọi của hợp chất H2N-[CH2]5-COOH là acid ___ .',
      answers: ['6-aminohexanoic']
    },
    {
      id: 85,
      sentence: 'Poly(methyl methacrylate) được dùng để chế tạo ___ .',
      answers: ['thủy tinh hữu cơ']
    },
    {
      id: 86,
      sentence: 'Trong các amine sau: CH3NH2, (CH3)2NH, C6H5NH2, chất có lực base yếu nhất là ___ .',
      answers: ['C6H5NH2']
    },
    {
      id: 87,
      sentence: 'Khi cho methylamine tiếp xúc với quỳ tím ẩm, quỳ tím sẽ chuyển sang màu ___ .',
      answers: ['xanh']
    },
    {
      id: 88,
      sentence: 'Sản phẩm cuối cùng của quá trình thủy phân hoàn toàn protein là các ___ .',
      answers: ['α-amino acid']
    },
    {
      id: 89,
      sentence: 'Để phân biệt glucose và saccharose, người ta thường dùng phản ứng ___ .',
      answers: ['tráng bạc']
    },
    {
      id: 90,
      sentence: 'Trong thí nghiệm nhận biết hồ tinh bột bằng iodine, khi đun nóng màu xanh tím sẽ ___ và hiện ra khi để nguội.',
      answers: ['mất đi']
    },
    { id: 91, sentence: 'Lipid bao gồm chất béo, sáp, steroid và ___ .', answers: ['phospholipid'] },
    { id: 92, sentence: 'Mỡ động vật và dầu thực vật để lâu ngày có mùi ôi do gốc acid béo không no bị ___ chậm bởi oxygen.', answers: ['oxi hóa'] },
    { id: 93, sentence: 'Fructose không có nhóm -CHO nhưng vẫn tráng bạc được là do trong môi trường ___ nó chuyển thành glucose.', answers: ['kiềm'] },
    { id: 94, sentence: 'Thủy phân hoàn toàn 1 mol chất béo luôn thu được ___ mol glycerol.', answers: ['1'] },
    { id: 95, sentence: 'Các hợp chất có liên kết peptide bền hơn trong môi trường trung tính và dễ bị thủy phân trong môi trường ___ .', answers: ['acid hoặc kiềm'] },
    { id: 96, sentence: 'Tơ nilon-6 được điều chế bằng phản ứng trùng hợp ___ .', answers: ['caprolactam'] },
    { id: 97, sentence: 'Tơ tằm và len thuộc loại polymer ___ .', answers: ['thiên nhiên'] },
    { id: 98, sentence: 'Nhựa Bakelite có cấu trúc mạch ___ nên rất bền nhiệt.', answers: ['không gian'] },
    { id: 99, sentence: 'Để khử mùi tanh của cá (do các amine gây ra), người ta thường dùng ___ (như giấm ăn, chanh).', answers: ['acid'] },
    { id: 100, sentence: 'Sản phẩm hữu cơ thu được khi cho ester CH3COOC2H5 tác dụng với NaOH là ___ .', answers: ['CH3COONa'] }//
 ],
  wordBank: [
    'ester', 'đơn chức', 'monocarboxylic acid', 'hữu cơ', 'triester', 'hỗn hợp', 
    'tổng hợp', 'thiên nhiên', 'saponin', 'tạp chức', 'ammonia', 'amino', 
    'đơn vị α-amino acid', 'phân tử', 'phản ứng', 'thấp', 'thường', 'ít tan', 
    'dứa chín', 'chuối chín', 'không tan', 'cây mía', 'hồ tinh bột', 'sợi', 
    'khí', 'bị nóng chảy', 'phân huỷ', 'không no', 'paracetamol',
    'thuận nghịch', 'xà phòng hoá', 'tráng bạc', 'hydrogen', 'H2', 'thuỷ phân',
    'xanh tím', 'cellulose trinitrate', 'base', 'kết tủa', 'tím', 'trùng hợp', 'trùng ngưng',
    '2', '6', '4', 'cắt', 'tăng', 'chất béo', 'monosaccharide', 'α-glucose', 'β-glucose',
    'glycoside', 'mạch dài', 'mạch', 'hydrocarbon', 'lưỡng tính', 'dạng sợi', 'dạng cầu',
    '2,4,6-tribromoaniline', 'polyamide', 'isoprene', '40%', 'mía', 'không phân nhánh',
    'phân nhánh', '-NH2', '-NH-', 'HCl', 'ion lưỡng cực', '-CO-', 'đông tụ', 'protein',
    'cellulose acetate', 'buta-1,3-diene', 'mạng lưới không gian',
    'CO2', 'H2O', 'Ag', 'khử', 'thuốc súng không khói', 'lysine', 'alanine',
    'muối của amino acid', 'nhân tạo', 'acrylonitrile', 'glucose', 'Ni', '6-aminohexanoic', 'thủy tinh hữu cơ',
    'C6H5NH2', 'xanh', 'α-amino acid', 'mất đi', 'phospholipid', 'oxi hóa', 'kiềm', '1', 
    'acid hoặc kiềm', 'caprolactam', 'không gian', 'acid', 'CH3COONa',
    // Đáp án nhiễu
    'đỏ', 'H2SO4', '30%', 'màu cam', 'tinh thể'
  ]
};