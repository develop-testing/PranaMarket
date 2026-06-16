CREATE SCHEMA IF NOT EXISTS `OnlineStore` DEFAULT CHARACTER SET utf8mb4;
USE `OnlineStore`;

CREATE TABLE IF NOT EXISTS `USERS` (
  `user_id` INT NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(`user_id`)
);

CREATE TABLE IF NOT EXISTS `PRODUCTS` (
  `product_id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `image` VARCHAR(250) NOT NULL UNIQUE,
  `descr` VARCHAR(2000) NOT NULL,
  `price` INT NOT NULL,
  `stock` INT NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(`product_id`)
);

CREATE TABLE IF NOT EXISTS `SHOPING_CART` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `product_id` INT NOT NULL,
  `user_id` INT NOT NULL,
  `name` VARCHAR(1000) NOT NULL,
  `quanity` INT UNSIGNED NOT NULL DEFAULT 1,
  `price` INT UNSIGNED NOT NULL DEFAULT 0,
  `cost` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY(`id`),
  UNIQUE KEY `user_product_unique` (`user_id`, `product_id`),
  FOREIGN KEY(`product_id`) REFERENCES `PRODUCTS` (`product_id`) ON DELETE CASCADE,
  FOREIGN KEY(`user_id`) REFERENCES `USERS` (`user_id`) ON DELETE CASCADE
);


INSERT INTO `PRODUCTS` (`name`, `image`, `descr`, `price`, `stock`) VALUES
  (
    "Профессиональный коврик для йоги из натурального каучука",
    "/kovrik.webp",
    "Экологичный нескользящий коврик толщиной 5 мм с отличной амортизацией. Подходит для хатха-йоги и аштанги.",
    6000,
    45
  ),
  (
    "Деревянный блок для йоги",
    "/block.jpg", 
    "Прочные блоки из пробкового дерева, помогают соблюдать правильное выравнивание в сложных асанах",
    2600,
    120
  ),
  (
    "Хлопковый стрейч ремень для йоги",
    "/remen.jpg",
    "Мягкий ремень с пряжкой для растяжки и углубления поз. Не растягивается со временем.",
    1300,
    200
  ),
  (
    "Эко сумка для коврика с регулируемым ремнем",
    "/sumka.webp",
    "Сумка из переработанного хлопка с отделением для воды и телефона. Подходит для ковриков длиной до 185 см.",
    3000,
    68
  ),
  (
    "Подушка для медитации Цзин",
    "/podushka.webp",
    "Наполнена гречневой шелухой, форма полумесяца для правильного наклона таза. Съемный хлопковый чехол.",
    5000,
    33
  ),
  (
    "Набор для офисной йоги",
    "/nabor.webp",
    "Компактный набор для занятий в офисе или дома. Коврик 3 мм, болстер 30x15 см.",
    9000,
    15
  ),
  (
    "Натуральный спрей для очистки коврика",
    "/sprei.webp",
    "Антибактериальный спрей без спирта. Освежает коврик после интенсивных занятий. Объем 250 мл.",
    2000,
    89
  ),
  (
    "Утяжелители для рук и ног",
    "/tjaj.jpg",
    "Мягкие утяжелители с песком, регулируемые липучкой. Добавляют нагрузку в йога-флоу и пилатес.",
    4000,
    57
  );
