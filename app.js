(() => {
  const sections = [
    {id:'start', title:'Cách dùng & ký hiệu', nav:'Bắt đầu'},
    {id:'basics', title:'Nền tảng từ con số 0', nav:'Nền tảng'},
    {id:'week9', title:'Tuần 9 · Trôi, khuếch tán & Hall', nav:'Tuần 9'},
    {id:'week10', title:'Tuần 10 · Hạt tải dư', nav:'Tuần 10'},
    {id:'week11', title:'Tuần 11 · Tiếp giáp pn', nav:'Tuần 11'},
    {id:'week12', title:'Tuần 12 · Diode pn', nav:'Tuần 12'},
    {id:'problems', title:'Khung giải bài tập', nav:'Bài tập'},
    {id:'mistakes', title:'Lỗi thường gặp', nav:'Nhắc nhớ'},
    {id:'next', title:'Cập nhật tiếp theo', nav:'Tiếp theo'}
  ];

  const nav = document.getElementById('navigation');
  const content = document.getElementById('content');
  nav.innerHTML = sections.map((s,i)=>`<a class="nav-link${i===0?' active':''}" href="#${s.id}"><span class="nav-dot"></span>${s.nav}</a>`).join('');

  const formula = (tex, compact=false) => `<div class="formula${compact?' compact':''}">\\[${tex}\\]</div>`;
  const section = (id,title,body) => `<section class="section" id="${id}"><h3>${title}</h3>${body}</section>`;
  const week = (id,n,title,body) => `<header class="week-heading" id="${id}"><span class="week-badge">T${n}</span><div><div class="week-kicker">Tuần ${n}</div><h2 class="week-title">${title}</h2></div></header>${body}`;
  const table = (heads,rows) => `<table><thead><tr>${heads.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  const parts = [];
  parts.push(`<section class="section" id="start"><div class="intro-card"><div><b>Học theo một mạch kiến thức</b><p>Điện tích và dấu dòng điện → trôi/khuếch tán → hạt tải dư → tiếp giáp pn → diode. Công thức dùng chỉ số dưới/ trên chuẩn, ví dụ \\(p_0\\), \\(N_D\\), \\(\\Delta p\\).</p></div><span class="intro-icon">∑</span></div><h3>Ký hiệu, đơn vị, hằng số</h3>${table(['Ký hiệu','Ý nghĩa','Đơn vị thường dùng'],[
    ['\\(n,p\\)','Mật độ electron, lỗ trống','cm⁻³'],['\\(n_0,p_0\\)','Mật độ cân bằng nhiệt','cm⁻³'],['\\(\\Delta n,\\Delta p\\)','Hạt tải dư so với cân bằng','cm⁻³'],['\\(N_D,N_A\\)','Nồng độ donor, acceptor đã ion hóa','cm⁻³'],['\\(\\mu_n,\\mu_p\\)','Độ linh động electron, lỗ trống','cm²/(V·s)'],['\\(D_n,D_p\\)','Hệ số khuếch tán','cm²/s'],['\\(\\tau_n,\\tau_p\\)','Thời gian sống hạt tải thiểu số','s'],['\\(L_n,L_p\\)','Độ dài khuếch tán','cm'],['\\(q\\)','Độ lớn điện tích electron: \\(1.602\\times10^{-19}\\,\\mathrm C\\)','C'],['\\(\\varepsilon_s=\\varepsilon_r\\varepsilon_0\\)','Điện môi bán dẫn; \\(\\varepsilon_0=8.854\\times10^{-14}\\,\\mathrm{F/cm}\\)','F/cm'],['\\(V_T=kT/q\\)','Điện áp nhiệt; 0.0259 V ở 300 K','V'],['Si, 300 K','\\(n_i=1.5\\times10^{10}\\,\\mathrm{cm^{-3}}\\) theo đề','—']])}<div class="note"><b>Giữ hệ đơn vị nhất quán:</b> nếu nồng độ dùng cm⁻³ thì khoảng cách dùng cm, diện tích cm², điện môi F/cm. Nhớ \\(1\\,\\mu\\mathrm m=10^{-4}\\,\\mathrm{cm}\\) và \\(1\\,\\mathrm m=100\\,\\mathrm{cm}\\). Dòng mật độ A/cm² nhân diện tích cm² để ra A.</div></section>`);

  parts.push(`<section class="section" id="basics"><h2 class="week-title">Nền tảng từ con số 0</h2>${section('','1.1 · Bán dẫn, pha tạp và cân bằng',`<p>Silicon tinh khiết có mật độ electron và lỗ trống bằng nhau. Donor tạo bán dẫn loại <b>n</b>: electron là hạt đa số, lỗ trống thiểu số. Acceptor tạo loại <b>p</b>: lỗ trống đa số, electron thiểu số. Với pha tạp nông, ion hóa hoàn toàn và vật liệu không suy biến:</p>${formula('np=n_i^2\\qquad\\text{(định luật tác dụng khối)}')}<ul><li>Loại n: \\(n_0\\approx N_D\\), \\(p_0=n_i^2/N_D\\).</li><li>Loại p: \\(p_0\\approx N_A\\), \\(n_0=n_i^2/N_A\\).</li></ul><p>Cân bằng nhiệt không có dòng tổng; hạt tải vẫn chuyển động nhiệt. Khi chiếu sáng/tiêm hạt tải, xuất hiện phần dư \\(\\Delta n,\\Delta p\\); cặp sinh thường cho \\(\\Delta n=\\Delta p\\).</p>`)}${section('','1.2 · Trôi và khuếch tán',`<ul><li><b>Trôi:</b> điện trường làm hạt tải có vận tốc có hướng. Electron chuyển động ngược \\(E\\), lỗ trống cùng chiều \\(E\\); dòng quy ước của cả hai hướng cùng chiều điện trường.</li><li><b>Khuếch tán:</b> hạt tải lan từ nơi nồng độ cao đến thấp do chuyển động nhiệt; dấu dòng phụ thuộc điện tích hạt.</li><li>Hai cơ chế cộng đại số. Cân bằng có thể có dòng trôi và khuếch tán riêng lẻ khác 0 nhưng triệt tiêu nhau.</li></ul>`)}${section('','1.3 · Tiếp giáp pn',`<p>Khi ghép p với n, hạt đa số khuếch tán qua ranh giới rồi để lại ion pha tạp cố định. Vùng gần ranh giới thiếu hạt tải tự do gọi là <b>vùng nghèo</b>. Điện trường nội sinh cản khuếch tán thêm. Phân cực thuận hạ hàng rào và bơm hạt tải qua tiếp giáp; phân cực ngược nâng hàng rào, làm rộng vùng nghèo.</p>`)}</section>`);

  parts.push(week('week9',9,'Trôi, khuếch tán, pha tạp biến thiên, Hall',
    section('','9.1 · Trôi và tính dẫn điện',`<p>Miền điện trường thấp:</p>${formula('v_n=-\\mu_n E,\\qquad v_p=+\\mu_p E','compact')}${formula('J_{n,\\mathrm{drift}}=qn\\mu_nE,\\quad J_{p,\\mathrm{drift}}=qp\\mu_pE\\quad\\text{(dòng quy ước)}')}${formula('J_{\\mathrm{drift}}=q(n\\mu_n+p\\mu_p)E,\\quad \\sigma=q(n\\mu_n+p\\mu_p),\\quad \\rho=\\frac1\\sigma,\\quad R=\\rho\\frac{\\ell}{A}')}
    <p>Nếu hạt đa số chi phối: loại n \\(\\sigma\\approx qN_D\\mu_n\\); loại p \\(\\sigma\\approx qN_A\\mu_p\\). Với thanh đều, \\(E\\approx V/\\ell\\), \\(I=JA\\).</p><p>Ở trường mạnh, vận tốc tiến tới \\(v_{\\rm sat}\\). Mô hình thực nghiệm dùng trong đề:</p>${formula('v=\\frac{\\mu_0E}{\\left[1+\\left(\\frac{\\mu_0E}{v_{\\rm sat}}\\right)^\\gamma\\right]^{1/\\gamma}},\\qquad \\gamma=2')}
    <p>Kiểm tra \\(\\mu_0E/v_{\\rm sat}\\): nhỏ thì gần Ohmic; lớn thì gần bão hòa.</p>`)+
    section('','9.2 · Khuếch tán và quan hệ Einstein',`${formula('J_{p,\\mathrm{diff}}=-qD_p\\frac{dp}{dx},\\qquad J_{n,\\mathrm{diff}}=+qD_n\\frac{dn}{dx}')}${formula('J_p=qp\\mu_pE-qD_p\\frac{dp}{dx},\\qquad J_n=qn\\mu_nE+qD_n\\frac{dn}{dx},\\quad J=J_n+J_p')}
    <div class="note warning"><b>Dấu dễ nhầm:</b> dòng khuếch tán electron có dấu cộng. Electron khuếch tán theo gradient mật độ, nhưng dòng quy ước ngược chiều chuyển động electron.</div><p>Ở cân bằng nhiệt:</p>${formula('\\frac{D_n}{\\mu_n}=\\frac{D_p}{\\mu_p}=V_T=\\frac{kT}{q},\\qquad D=\\mu V_T')}`)+
    section('','9.3 · Gradient pha tạp và điện trường nội sinh',`<p>Ở cân bằng dòng đa số bằng 0. Với loại n, \\(n\\approx N_D(x)\\); với loại p, \\(p\\approx N_A(x)\\):</p>${formula('E_{\\rm int}=-V_T\\frac{d\\ln n}{dx}\\approx -V_T\\frac{d\\ln N_D}{dx}\\quad (n\\text{-type})')}${formula('E_{\\rm int}=+V_T\\frac{d\\ln p}{dx}\\approx +V_T\\frac{d\\ln N_A}{dx}\\quad (p\\text{-type})')}
    <p>Nếu \\(N_D(x)=N_0e^{-x/a}\\), thì \\(E_{\\rm int}=+V_T/a\\), không đổi theo x. Điện thế \\(\\phi(x_2)-\\phi(x_1)=-\\int E\\,dx\\); mép vùng năng lượng đổi \\(\\Delta E_C=-q\\Delta\\phi\\). Tính theo eV, trị số đổi năng lượng electron bằng \\(-\\Delta\\phi\\) tính theo volt.</p>`)+
    section('','9.4 · Hiệu ứng Hall',`<p>Lực Lorentz làm hạt tải dồn sang cạnh bên cho tới khi điện trường Hall cân bằng lực từ. Với mô hình một loại hạt tải:</p>${formula('R_H=\\frac{E_H}{JB},\\qquad |R_H|\\approx\\frac1{qN}')}${formula('V_H=R_H\\frac{IB}{t},\\qquad N=\\frac1{q|R_H|},\\qquad \\mu_H=|R_H|\\sigma')}
    <p>Trong quy ước thường dùng, electron loại n cho \\(R_H<0\\), lỗ trống loại p cho \\(R_H>0\\). Điện trở suất dọc: \\(\\rho=V_{\\rm long}A/(I\\ell)\\), rồi \\(\\sigma=1/\\rho\\).</p><div class="note warning">Dấu đo Hall phụ thuộc hướng trục, chiều dòng và chiều từ trường. Xác định quy ước hình học của đề trước khi kết luận loại bán dẫn.</div>`)));

  parts.push(week('week10',10,'Hạt tải dư, tái hợp và khuếch tán lưỡng cực',
    section('','10.1 · Hạt tải dư, tái hợp, tiêm thấp',`<p>\\(n=n_0+\\Delta n\\), \\(p=p_0+\\Delta p\\); khi tiêm cặp thường \\(\\Delta n=\\Delta p=\\Delta\\). Tiêm thấp: loại n \\(\\Delta\\ll N_D\\); loại p \\(\\Delta\\ll N_A\\). Khi đó:</p>${formula('R_{\\rm net}\\approx\\frac{\\Delta}{\\tau_0},\\qquad \\Delta_{\\rm ss}=G_L\\tau_0')}
    <p>Tái hợp có thể qua bức xạ (đáng kể ở vùng cấm thẳng), bẫy SRH (thường quan trọng ở Si), hoặc Auger (mạnh khi pha tạp/tiêm cao). Nếu cơ chế độc lập:</p>${formula('\\frac1{\\tau_{\\rm eff}}=\\frac1{\\tau_{\\rm rad}}+\\frac1{\\tau_{\\rm SRH}}+\\frac1{\\tau_{\\rm Auger}}')}
    <p>Khi tắt sáng tại \\(t=0\\):</p>${formula('\\frac{d\\Delta}{dt}=-\\frac{\\Delta}{\\tau_0},\\qquad \\Delta(t)=\\Delta(0)e^{-t/\\tau_0},\\qquad p(t)=p_0+\\Delta(t)')}${formula('t=\\tau_0\\ln\\frac1f\\quad(\\Delta/\\Delta(0)=f);\\qquad t_{50\\%}=\\tau_0\\ln2')}`)+
    section('','10.2 · Khuếch tán thiểu số ổn định',`<p>Không điện trường, không sinh trong khối, trạng thái ổn định:</p>${formula('D\\frac{d^2\\Delta}{dx^2}-\\frac{\\Delta}{\\tau_0}=0,\\qquad L=\\sqrt{D\\tau_0}')}
    <p>Với thanh bán vô hạn \\(x\\ge0\\), \\(\\Delta(0)=\\Delta_s\\), \\(\\Delta(\\infty)=0\\):</p>${formula('\\Delta(x)=\\Delta_s e^{-x/L}')}
    <p>Ví dụ electron thiểu số trong vật liệu p:</p>${formula('J_n(x)=qD_n\\frac{dn}{dx}=-\\frac{qD_n\\Delta_s}{L_n}e^{-x/L_n}')}
    <p>Dấu âm phụ thuộc trục x; độ lớn dòng giảm dần theo khoảng cách. Dùng cm nhất quán để ra A/cm².</p>`)+
    section('','10.3 · Haynes–Shockley và quasi-Fermi',`<p>Đỉnh xung thiểu số trôi khoảng \\(x=\\mu Et\\), nên \\(\\mu\\approx x/(Et)\\); sau đó \\(D=\\mu V_T\\). Ngoài cân bằng, electron và lỗ trống được mô tả bởi hai mức quasi-Fermi:</p>${formula('n=n_i\\exp\\!\\left(\\frac{E_{Fn}-E_i}{kT}\\right),\\qquad p=n_i\\exp\\!\\left(\\frac{E_i-E_{Fp}}{kT}\\right)')}${formula('E_{Fn}-E_i=V_T\\ln\\frac{n}{n_i},\\quad E_i-E_{Fp}=V_T\\ln\\frac{p}{n_i},\\quad E_{Fn}-E_{Fp}=V_T\\ln\\frac{np}{n_i^2}')}
    <p>Ở đỉnh xung loại n, trước tiên lấy \\(n_0\\approx N_D\\), \\(p_0=n_i^2/N_D\\), rồi cộng \\(\\Delta n=\\Delta p\\) vào từng mật độ tổng trước khi thế vào logarit. Dùng \\(V_T=0.0259\\,\\mathrm{eV}\\) nếu biểu diễn năng lượng bằng eV ở 300 K.</p>`)+
    section('','10.4 · Khuếch tán lưỡng cực',`<p>Electron và lỗ trống dư hút nhau nên thường khuếch tán như một gói gần trung hòa (\\(\\Delta n\\approx\\Delta p\\)). Hệ số khuếch tán và độ linh động tổng quát:</p>${formula('D_a=\\frac{\\mu_nD_p+\\mu_pD_n}{\\mu_n+\\mu_p},\\qquad \\mu_a=\\frac{\\mu_n\\mu_p(D_p-D_n)}{\\mu_nD_p+\\mu_pD_n}')}
    <p>Dấu của \\(\\mu_a\\) theo trục x đã chọn. Trong tiêm thấp, thông số vận chuyển của gói bị chi phối gần bởi hạt thiểu số: loại n gần lỗ trống, loại p gần electron.</p>`)));

  parts.push(week('week11',11,'Tiếp giáp pn và vùng nghèo',
    section('','11.1 · Điện thế tiếp xúc và bề rộng vùng nghèo',`<p>Ở 300 K, ion hóa hoàn toàn, pha tạp không suy biến:</p>${formula('V_{\\rm bi}=V_T\\ln\\!\\left(\\frac{N_AN_D}{n_i^2}\\right)')}
    <p>Đối với tiếp giáp đột ngột, trung hòa điện tích vùng nghèo cho:</p>${formula('N_Ax_p=N_Dx_n,\\qquad W=x_p+x_n')}
    <p>Vùng nghèo ăn sâu hơn phía pha tạp nhẹ. Ở không phân cực:</p>${formula('W_0=\\sqrt{\\frac{2\\varepsilon_s}{q}\\left(\\frac1{N_A}+\\frac1{N_D}\\right)V_{\\rm bi}}')}${formula('x_n=W\\frac{N_A}{N_A+N_D},\\qquad x_p=W\\frac{N_D}{N_A+N_D},\\qquad |E_{\\max}|=\\frac{2V_{\\rm bi}}W')}`)+
    section('','11.2 · Phân cực ngược',`<p>Phân cực ngược \\(V_R\\) làm hàng rào thành \\(V_{\\rm bi}+V_R\\):</p>${formula('W=\\sqrt{\\frac{2\\varepsilon_s}{q}\\left(\\frac1{N_A}+\\frac1{N_D}\\right)(V_{\\rm bi}+V_R)},\\qquad |E_{\\max}|=\\frac{2(V_{\\rm bi}+V_R)}W')}
    <p>Chia \\(W\\) về hai phía bằng cùng công thức trung hòa điện tích ở trên. Phân cực thuận \\(V_a>0\\) làm hàng rào \\(V_{\\rm bi}-V_a\\).</p>`)+
    section('','11.3 · Điện dung tiếp giáp',`<p>Điện dung trên đơn vị diện tích và tổng điện dung:</p>${formula("C'=\\frac{\\varepsilon_s}{W}=\\sqrt{\\frac{q\\varepsilon_sN_AN_D}{2(N_A+N_D)(V_{\\rm bi}+V_R)}},\\qquad C=C'A")}
    <p>Với tiếp giáp một phía \\(p^+n\\), \\(N_A\\gg N_D\\), vùng nghèo gần như nằm phía n:</p>${formula("W\\approx x_n\\approx\\sqrt{\\frac{2\\varepsilon_s(V_{\\rm bi}+V_R)}{qN_D}},\\qquad \\frac1{(C')^2}=\\frac{2(V_{\\rm bi}+V_R)}{q\\varepsilon_sN_D}")}
    <p>Độ dốc đồ thị \\((1/C')^2\\) theo \\(V_R\\) là \\(m=2/(q\\varepsilon_sN_D)\\), do đó \\(N_D=2/(q\\varepsilon_s m)\\). Nếu đề cho tổng C, chia A trước khi dùng quan hệ theo C′.</p>`)+
    section('','11.4 · Đánh thủng và tiếp giáp graded',`<ul><li><b>Zener:</b> tiếp giáp pha tạp mạnh, vùng nghèo hẹp, xuyên hầm lượng tử.</li><li><b>Avalanche:</b> điện trường gia tốc hạt; va chạm ion hóa sinh thêm cặp.</li></ul>${formula('V_B\\approx\\frac{\\varepsilon_sE_{\\rm crit}^2}{2qN_B}')}
    <p>Xấp xỉ cho tiếp giáp một phía khi bỏ qua \\(V_{\\rm bi}\\) so với điện áp đánh thủng. Với pha tạp biến thiên, bắt đầu từ Poisson \\(dE/dx=\\rho/\\varepsilon_s\\), rồi tích phân theo mật độ điện tích; đừng dùng trường tuyến tính của tiếp giáp đều.</p>`)));

  parts.push(week('week12',12,'Diode pn',
    section('','12.1 · Tiêm hạt tải và diode lý tưởng',`<p>Phân cực thuận làm giảm hàng rào; mật độ thiểu số tại mép vùng nghèo tăng theo hàm mũ. Trong vùng trung hòa, hạt tiêm khuếch tán rồi tái hợp. Mô hình lý tưởng giả sử tiếp giáp đột ngột, tiêm thấp, trạng thái ổn định và bỏ qua tái hợp/sinh trong vùng nghèo.</p>${formula('I=I_S\\!\\left(e^{V_a/V_T}-1\\right),\\qquad J=J_S\\!\\left(e^{V_a/V_T}-1\\right)')}
    <p>Dòng bão hòa ngược của diode dài:</p>${formula('I_S=qA n_i^2\\left[\\frac{D_p}{L_pN_D}+\\frac{D_n}{L_nN_A}\\right],\\quad L_p=\\sqrt{D_p\\tau_p},\\quad L_n=\\sqrt{D_n\\tau_n}')}
    <p>\\(L_p\\) là độ dài khuếch tán lỗ trống thiểu số phía n; \\(L_n\\) là của electron thiểu số phía p. Nếu \\(V_a\\gg V_T\\), có thể bỏ \\(-1\\). Dòng tăng M lần cần:</p>${formula('\\Delta V=V_T\\ln M;\\quad 10\\times\\approx59.6\\,\\mathrm{mV},\\quad100\\times\\approx119\\,\\mathrm{mV}\\ (300\\,\\mathrm K)')}`)+
    section('','12.2 · Nồng độ biên và cách tính dòng',`<p>Nồng độ thiểu số cân bằng rồi nồng độ biên dưới phân cực:</p>${formula('p_{n0}=\\frac{n_i^2}{N_D},\\quad n_{p0}=\\frac{n_i^2}{N_A}')}${formula('p_n(x_n)=p_{n0}e^{V_a/V_T},\\qquad n_p(-x_p)=n_{p0}e^{V_a/V_T}')}
    <p>Nồng độ dư bằng mật độ cân bằng nhân \\([e^{V_a/V_T}-1]\\). Quy trình tính dòng: (1) nhận dạng hai phía và hạt thiểu số; (2) tính nồng độ cân bằng; (3) tính \\(D=\\mu V_T\\) nếu cần; (4) tính L; (5) tính \\(I_S\\); (6) thế I–V. Ở phân cực ngược lý tưởng, \\(I\\approx-I_S\\).</p>
    <div class="note">Diode ngắn nếu bề dày vùng trung hòa \\(W\\ll L\\): profile gần tuyến tính. Kiểm tra W/L trước khi dùng mô hình diode dài.</div>`)+
    section('','12.3 · Thành phần không lý tưởng',`<ul><li>Sinh cặp trong vùng nghèo dưới phân cực ngược tạo thêm dòng ngược, tăng theo độ rộng vùng nghèo.</li><li>Tái hợp trong vùng nghèo dưới thuận thường gần \\(I\\propto e^{V_a/(2V_T)}\\); khuếch tán lý tưởng gần \\(e^{V_a/V_T}\\).</li><li>Tiêm mức cao xảy ra khi hạt dư gần bằng hạt đa số cân bằng; xấp xỉ tiêm thấp không còn đúng.</li><li>Điện trở nối tiếp đáng kể ở dòng cao: \\(V_{\\rm app}=V_j+Ir_s\\).</li></ul><p>Trong \\(I_S\\), phần electron tỉ lệ \\(D_n/(L_nN_A)\\); phần lỗ trống tỉ lệ \\(D_p/(L_pN_D)\\). Tính hai phần riêng rồi mới lấy tỉ số dòng.</p>`)+
    section('','12.4 · Tín hiệu nhỏ và điện tích lưu trữ',`<p>Điện trở vi sai tại điểm làm việc Q, với hệ số lý tưởng \\(n_d\\):</p>${formula('r_d=\\left(\\frac{dI}{dV}\\right)^{-1}\\approx\\frac{n_dV_T}{I_D}')}
    <p>Đây là nghịch đảo độ dốc I–V tại Q, không phải điện trở DC \\(V_D/I_D\\). Điện dung khuếch tán bắt nguồn từ điện tích hạt thiểu số lưu trữ:</p>${formula('C_d\\approx\\tau_T\\frac{dI}{dV}\\approx\\frac{\\tau_TI_D}{n_dV_T},\\qquad C_j=\\frac{\\varepsilon_sA}{W}')}
    <p>Thuận thường \\(C_d\\) lớn; ngược thường \\(C_j\\) chi phối. Khi chuyển từ thuận sang ngược, điện tích dư phải được lấy đi trước khi diode khóa. Với bài thời gian lưu trữ, viết cân bằng điện tích và thống nhất định nghĩa độ lớn/dấu dòng ngược theo đề.</p>`)));

  parts.push(`<section class="section" id="problems"><h2 class="week-title">Khung giải bài tập trọng tâm</h2>${section('','Tuần 9',`<ol><li><b>Dẫn điện/thanh n/bão hòa:</b> \\(n\\approx N_D\\); tính \\(\\sigma,\\rho,R\\); đổi chiều dài sang cm; rồi tính \\(E,v,J=qn|v|,I=JA\\). Trường cao dùng đúng \\(\\gamma=2\\).</li><li><b>Gradient lỗ trống:</b> tìm \\(D_p=\\mu_pV_T\\), lấy \\(dp/dx\\), tính \\(J_{p,\\rm diff}=-qD_pdp/dx\\), cộng dòng trôi.</li><li><b>Donor mũ:</b> lấy đạo hàm \\(d\\ln N_D/dx\\), suy E; tích phân \\(\\Delta\\phi=-E\\Delta x\\), rồi đổi mép năng lượng.</li><li><b>Hall:</b> đổi độ dày và B; tính \\(R_H=V_Ht/(IB)\\), N, điện trở suất dọc và độ linh động. Dùng sơ đồ cực tính để xác định loại.</li></ol>`)}${section('','Tuần 10',`<ol><li><b>Chiếu rồi tắt:</b> \\(p_0=n_i^2/N_D\\); \\(\\Delta_{ss}=G_L\\tau_0\\); kiểm tra \\(\\Delta_{ss}\\ll N_D\\); sau đó \\(p(t)=p_0+\\Delta_{ss}e^{-t/\\tau_0}\\).</li><li><b>Khuếch tán bề mặt:</b> tính \\(L=\\sqrt{D\\tau}\\), viết \\(\\Delta(x)=\\Delta(0)e^{-x/L}\\), lấy đạo hàm để được dòng.</li><li><b>Haynes–Shockley:</b> \\(\\mu=x/(Et)\\), \\(D=\\mu V_T\\); cộng hạt dư vào n,p tổng rồi tính mức quasi-Fermi.</li></ol>`)}${section('','Tuần 11',`<ol><li>Tính \\(V_{bi}\\) bằng log tự nhiên \\(\\ln\\).</li><li>Tính W với \\(V_{bi}\\) hoặc \\(V_{bi}+V_R\\); chia về \\(x_n,x_p\\); kiểm tra \\(N_Ax_p=N_Dx_n\\).</li><li>Tính \\(|E_{max}|=2V_{total}/W\\).</li><li>Điện dung: \\(C'=\\varepsilon_s/W\\), rồi \\(C=C'A\\).</li><li>Với tiếp giáp một phía, kiểm tra giả thiết pha tạp trước khi xấp xỉ; từ C–V dùng độ dốc để tìm pha tạp phía nhẹ.</li></ol>`)}${section('','Tuần 12',`<ol><li>Đổi hệ số tăng dòng M thành \\(\\Delta V=V_T\\ln M\\).</li><li>Tính mật độ thiểu số cân bằng \\(n_i^2/N\\); nhân \\(e^{V_a/V_T}\\) để được mật độ biên.</li><li>Tính \\(D,L,I_S\\), sau đó dùng phương trình diode.</li><li>Chia dòng electron/lỗ từ hai số hạng trong \\(I_S\\).</li><li>So W với L để chọn diode dài/ngắn; tính riêng dòng sinh vùng nghèo nếu yêu cầu.</li><li>\\(r_d=n_dV_T/I_D\\), \\(C_d\\approx\\tau_TI_D/(n_dV_T)\\).</li></ol>`)}</section>`);

  parts.push(`<section class="section" id="mistakes"><h2 class="week-title">Những lỗi cần chủ động tránh</h2><ol><li>Nhầm chiều dòng quy ước electron với chiều chuyển động electron.</li><li>Đổi sai đơn vị cm, μm, m; \\(1\\,\\mu m=10^{-4}\\,cm\\).</li><li>Dùng log10 thay vì \\(\\ln\\) trong quan hệ hàm mũ.</li><li>Nhầm \\(N_A,N_D\\) với mật độ thiểu số \\(n_i^2/N\\).</li><li>Đảo dấu điện áp: ngược làm hàng rào \\(V_{bi}+V_R\\).</li><li>Quên \\(-1\\) khi \\(V_a\\) không lớn hơn nhiều \\(V_T\\).</li><li>Nhầm điện dung trên diện tích (F/cm²) với tổng C (F).</li><li>Dùng mô hình diode dài mà chưa so W với L.</li><li>Kết luận tiêm thấp mà chưa so hạt dư với mật độ đa số.</li><li>Ghi \\(E_{max}\\) có dấu khi đề hỏi độ lớn; nói rõ quy ước trục.</li></ol></section>`);
  parts.push(`<section class="section" id="next"><div class="intro-card"><div><b>Đang ở bản tuần 9–12</b><p>Khi có tài liệu tuần 13–15, bổ sung nội dung trước rồi mới rút gọn thành tờ A4 tự chép theo quy định môn học.</p></div><span class="intro-icon">↗</span></div></section>`);

  content.innerHTML = parts.join('');
  const mjReady = window.MathJax && window.MathJax.startup && window.MathJax.startup.promise;
  if (mjReady) window.MathJax.startup.promise.then(()=>window.MathJax.typesetPromise([content]));
  else window.addEventListener('load',()=>window.MathJax?.typesetPromise?.([content]));

  const search = document.getElementById('search');
  const status = document.getElementById('search-status');
  const searchable = [...content.querySelectorAll('.section,.week-heading')];
  const runSearch = () => {
    const q=search.value.trim().toLocaleLowerCase('vi');
    if (!q) { searchable.forEach(el=>el.classList.remove('hidden-search')); status.textContent=''; return; }
    let hits=0;
    searchable.forEach(el=>{const match=el.textContent.toLocaleLowerCase('vi').includes(q);el.classList.toggle('hidden-search',!match);if(match)hits++;});
    status.textContent=hits?`Có ${hits} mục khớp “${search.value}”.`:`Không tìm thấy “${search.value}”.`;
  };
  search.addEventListener('input',runSearch);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}if(e.key==='Escape'&&document.activeElement===search){search.value='';runSearch();search.blur();}});
  const themeButton=document.getElementById('theme-toggle');
  themeButton.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('semiconductor-theme',document.body.classList.contains('dark')?'dark':'light');});
  if(localStorage.getItem('semiconductor-theme')==='dark')document.body.classList.add('dark');
  const links=[...nav.querySelectorAll('.nav-link')];
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${id}`));}});},{rootMargin:'-20% 0px -68% 0px'});
  sections.forEach(s=>{const el=document.getElementById(s.id);if(el)observer.observe(el);});
})();


