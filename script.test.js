// тесты
function runBasicTests() {
  console.log('\n');
  
  // Тест 1:  Успешный 
  console.log('Test 1: countDown(3)');
  console.log('Expected: 3, 2, 1');
  countDown(3);
  
  
  // Тест 2: Граничное значение
  console.log('Test 2: countDown(1)');
  console.log('Expected: 1');
  countDown(1);
  
  
  // Тест 3: Некорректный ввод
  console.log('Test 3: countDown(-5)');
  console.log('Expected: "Ошибка: укажите целое положительное число"');
  countDown(-5);
}

runBasicTests();
