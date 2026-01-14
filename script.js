function countDown(n) {
    
    if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
      console.log('Ошибка: укажите целое положительное число');
      return;
    }
    
    // Обратный отсчет
    for (let i = n; i >= 1; i--) {
      console.log(i);
    }
  }
  countDown(3)
  countDown(-1)
 countDown(0)
 countDown()
 countDown(0,99)
 countDown(1)

 