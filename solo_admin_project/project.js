const product_data = [
      { category: "상의", brand: 'Supreme', product: '슈프림 박스로고 후드티', price: '390,000' },
      { category: "하의", brand: 'DIESEL', product: '디젤 트랙 팬츠', price: '188,000' },
      { category: "신발", brand: 'Nike', product: '에어포스 1', price: '137,000' },
      { category: "패션잡화", brand: 'Music&Goods', product: '빵빵이 키링', price: '29,000' },
    ];

    const product_data_Table = document.getElementById('product_data_Table');

    product_data.forEach((item) => {
      const row = product_data_Table.insertRow();
      row.insertCell(0).innerHTML = item.category;
      row.insertCell(1).innerHTML = item.brand;
      row.insertCell(2).innerHTML = item.product;
      row.insertCell(3).innerHTML = item.price;
    });

    // 2. 다크모드 기능
    const modeBtn = document.getElementById('darkModeBtn');
    const htmlElement = document.documentElement;

    modeBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-bs-theme');
      if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-bs-theme', 'light');
        modeBtn.innerHTML = '🌙 다크모드';
        modeBtn.classList.replace('btn-light', 'btn-outline-secondary');
      } else {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        modeBtn.innerHTML = '☀️ 라이트모드';
        modeBtn.classList.replace('btn-outline-secondary', 'btn-light');
      }
    });

    // 3. 실시간 시계 기능
    function updateClock() {
      const now = new Date();
      // 한국 시간으로 표시
      const timeString = now.toLocaleString('ko-KR'); 
      document.getElementById('current-time').innerText = timeString;
    }

    // setInterval함수로 1000ms 1초마다 업데이트
    setInterval(updateClock, 1000);
    
    // 페이지 로드되자마자 즉시 시간을 표시핰
    updateClock();
