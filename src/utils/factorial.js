// Функція для обчислення факторіалу з затримкою 
export function calculateFactorial(num) {
  if (num <= 1) return 1;
  // Штучна затримка для імітації складних обчислень
  let start = Date.now();
  while (Date.now() - start < 100) {}
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}
