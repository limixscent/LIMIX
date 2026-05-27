let sales = JSON.parse(localStorage.getItem('limix_sales') || '[]');

function rupiah(num){
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function renderSales(){
  const salesList = document.getElementById('salesList');
  salesList.innerHTML = '';

  let totalSales = 0;
  let totalFee = 0;
  let totalProfit = 0;

  sales.forEach(item => {
    totalSales += item.jual;
    totalFee += item.fee;
    totalProfit += item.profit;

    salesList.innerHTML += `
      <div class="sale">
        <h3>${item.parfum}</h3>
        <p>${item.size}</p>
        <p>Harga Jual: ${rupiah(item.jual)}</p>
        <p>Profit: ${rupiah(item.profit)}</p>
      </div>
    `;
  });

  document.getElementById('totalSales').textContent = rupiah(totalSales);
  document.getElementById('totalFee').textContent = rupiah(totalFee);
  document.getElementById('totalProfit').textContent = rupiah(totalProfit);
}

function saveSale(){
  const parfum = document.getElementById('parfum').value;
  const size = document.getElementById('size').value;
  const jual = Number(document.getElementById('jual').value || 0);
  const hpp = Number(document.getElementById('hpp').value || 0);
  const fee = Number(document.getElementById('fee').value || 0);

  const profit = jual - hpp - fee;

  sales.unshift({
    parfum,
    size,
    jual,
    hpp,
    fee,
    profit
  });

  localStorage.setItem('limix_sales', JSON.stringify(sales));

  renderSales();
}

renderSales();
