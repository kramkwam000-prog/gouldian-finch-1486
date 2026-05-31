-- =====================================================================
--  Gouldian Finch — Women's Wear Store
--  MySQL / MariaDB schema + seed data (auto-exported from live DB)
--  Import this file into phpMyAdmin (database: your Hostinger DB)
--  Charset: utf8mb4 (full Arabic + emoji support)
-- =====================================================================

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;

/*M!999999\- enable the sandbox mode */ 
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(10) unsigned NOT NULL,
  `product_id` int(10) unsigned NOT NULL,
  `size` varchar(20) DEFAULT NULL,
  `color` varchar(40) DEFAULT NULL,
  `qty` int(11) NOT NULL DEFAULT 1,
  `unit_price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_cart_user` (`user_id`),
  KEY `fk_cart_product` (`product_id`),
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `order_id` int(10) unsigned NOT NULL,
  `product_id` int(10) unsigned DEFAULT NULL,
  `name_en` varchar(190) NOT NULL,
  `name_ar` varchar(190) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `size` varchar(20) DEFAULT NULL,
  `color` varchar(40) DEFAULT NULL,
  `qty` int(11) NOT NULL DEFAULT 1,
  `unit_price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_oi_order` (`order_id`),
  CONSTRAINT `fk_oi_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES
(1,1,1,'Bloom Maxi Dress','فستان بلوم ماكسي','/assets/products/women-2.jpg','L','Coral',2,1350.00),
(2,2,1,'Bloom Maxi Dress','فستان بلوم ماكسي','/assets/products/women-3.jpg','XL','Teal',1,1420.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(10) unsigned DEFAULT NULL,
  `full_name` varchar(120) NOT NULL,
  `phone` varchar(40) NOT NULL,
  `email` varchar(190) DEFAULT NULL,
  `governorate` varchar(80) NOT NULL,
  `city` varchar(80) DEFAULT NULL,
  `address` text NOT NULL,
  `notes` text DEFAULT NULL,
  `payment` varchar(30) NOT NULL DEFAULT 'cod',
  `subtotal` decimal(10,2) NOT NULL,
  `shipping` decimal(10,2) NOT NULL DEFAULT 0.00,
  `discount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total` decimal(10,2) NOT NULL,
  `coupon` varchar(40) DEFAULT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_orders_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES
(1,2,'Test User','01000000000',NULL,'Cairo',NULL,'123 St',NULL,'cod',2700.00,0.00,270.00,2430.00,'FINCH10','pending','2026-05-30 19:36:35'),
(2,3,'Test User','01000000000',NULL,'Cairo',NULL,'5 Nile St',NULL,'cod',1420.00,60.00,213.00,1267.00,'FINCH15','pending','2026-05-30 20:01:32');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `product_colors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_colors` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `product_id` int(10) unsigned NOT NULL,
  `name_en` varchar(40) NOT NULL,
  `name_ar` varchar(40) NOT NULL,
  `hex` varchar(20) NOT NULL,
  `image` varchar(255) NOT NULL,
  `sort` int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_colors_product` (`product_id`),
  CONSTRAINT `fk_colors_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `product_colors` WRITE;
/*!40000 ALTER TABLE `product_colors` DISABLE KEYS */;
INSERT INTO `product_colors` VALUES
(1,1,'Magenta','ماجنتا','#C13BCB','/assets/products/women-1.jpg',1),
(2,1,'Coral','كورال','#FF6A4D','/assets/products/women-2.jpg',2),
(3,1,'Teal','تركوازي','#19C5C5','/assets/products/women-3.jpg',3),
(4,2,'Coral','كورال','#FF6A4D','/assets/products/women-2.jpg',1),
(5,2,'Pink','وردي','#FF3B6B','/assets/products/women-1.jpg',2),
(6,3,'Pink','وردي','#FF3B6B','/assets/products/women-3.jpg',1),
(7,3,'Yellow','أصفر','#FFC53D','/assets/products/women-4.jpg',2),
(8,4,'Yellow','أصفر','#FFC53D','/assets/products/women-4.jpg',1),
(9,4,'Pink','وردي','#FF3B6B','/assets/products/women-3.jpg',2),
(10,5,'Teal','تركوازي','#19C5C5','/assets/products/set-1.jpg',1),
(11,5,'Blue','أزرق','#3B6BFF','/assets/products/set-2.jpg',2),
(12,6,'Blue','أزرق','#3B6BFF','/assets/products/set-2.jpg',1),
(13,6,'Teal','تركوازي','#19C5C5','/assets/products/set-1.jpg',2),
(14,7,'Blue','أزرق','#3B6BFF','/assets/products/men-1.jpg',1),
(15,7,'Violet','بنفسجي','#8B5CF6','/assets/products/men-2.jpg',2),
(16,8,'Violet','بنفسجي','#8B5CF6','/assets/products/men-2.jpg',1),
(17,8,'Blue','أزرق','#3B6BFF','/assets/products/men-1.jpg',2),
(18,9,'Teal','تركوازي','#19C5C5','/assets/products/girls-1.jpg',1),
(19,9,'Lime','ليموني','#5FD068','/assets/products/girls-2.jpg',2),
(20,10,'Lime','ليموني','#5FD068','/assets/products/girls-2.jpg',1),
(21,10,'Teal','تركوازي','#19C5C5','/assets/products/girls-1.jpg',2),
(22,11,'Teal','تركوازي','#19C5C5','/assets/products/beach-1.jpg',1),
(23,11,'Coral','كورال','#FF6A4D','/assets/products/beach-2.jpg',2),
(24,12,'Coral','كورال','#FF6A4D','/assets/products/beach-2.jpg',1),
(25,12,'Teal','تركوازي','#19C5C5','/assets/products/beach-1.jpg',2);
/*!40000 ALTER TABLE `product_colors` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `product_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_images` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `product_id` int(10) unsigned NOT NULL,
  `color_id` int(10) unsigned DEFAULT NULL,
  `url` varchar(255) NOT NULL,
  `is_primary` tinyint(1) NOT NULL DEFAULT 0,
  `sort` int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_images_product` (`product_id`),
  CONSTRAINT `fk_images_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `product_images` WRITE;
/*!40000 ALTER TABLE `product_images` DISABLE KEYS */;
INSERT INTO `product_images` VALUES
(1,1,NULL,'/assets/products/women-1.jpg',1,1),
(2,1,NULL,'/assets/products/women-2.jpg',0,2),
(3,1,NULL,'/assets/products/women-3.jpg',0,3),
(4,2,NULL,'/assets/products/women-2.jpg',1,1),
(5,2,NULL,'/assets/products/women-1.jpg',0,2),
(6,3,NULL,'/assets/products/women-3.jpg',1,1),
(7,3,NULL,'/assets/products/women-4.jpg',0,2),
(8,4,NULL,'/assets/products/women-4.jpg',1,1),
(9,4,NULL,'/assets/products/women-3.jpg',0,2),
(10,5,NULL,'/assets/products/set-1.jpg',1,1),
(11,5,NULL,'/assets/products/set-2.jpg',0,2),
(12,6,NULL,'/assets/products/set-2.jpg',1,1),
(13,6,NULL,'/assets/products/set-1.jpg',0,2),
(14,7,NULL,'/assets/products/men-1.jpg',1,1),
(15,7,NULL,'/assets/products/men-2.jpg',0,2),
(16,8,NULL,'/assets/products/men-2.jpg',1,1),
(17,8,NULL,'/assets/products/men-1.jpg',0,2),
(18,9,NULL,'/assets/products/girls-1.jpg',1,1),
(19,9,NULL,'/assets/products/girls-2.jpg',0,2),
(20,10,NULL,'/assets/products/girls-2.jpg',1,1),
(21,10,NULL,'/assets/products/girls-1.jpg',0,2),
(22,11,NULL,'/assets/products/beach-1.jpg',1,1),
(23,11,NULL,'/assets/products/beach-2.jpg',0,2),
(24,12,NULL,'/assets/products/beach-2.jpg',1,1),
(25,12,NULL,'/assets/products/beach-1.jpg',0,2);
/*!40000 ALTER TABLE `product_images` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `product_sizes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_sizes` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `product_id` int(10) unsigned NOT NULL,
  `label` varchar(20) NOT NULL,
  `price_override` decimal(10,2) DEFAULT NULL,
  `sort` int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_sizes_product` (`product_id`),
  CONSTRAINT `fk_sizes_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `product_sizes` WRITE;
/*!40000 ALTER TABLE `product_sizes` DISABLE KEYS */;
INSERT INTO `product_sizes` VALUES
(1,1,'S',NULL,1),
(2,1,'M',NULL,2),
(3,1,'L',1350.00,3),
(4,1,'XL',1420.00,4),
(5,2,'S',NULL,1),
(6,2,'M',NULL,2),
(7,2,'L',1510.00,3),
(8,2,'XL',1580.00,4),
(9,3,'S',NULL,1),
(10,3,'M',NULL,2),
(11,3,'L',730.00,3),
(12,3,'XL',770.00,4),
(13,4,'S',NULL,1),
(14,4,'M',NULL,2),
(15,4,'L',760.00,3),
(16,4,'XL',800.00,4),
(17,5,'S',NULL,1),
(18,5,'M',NULL,2),
(19,5,'L',1240.00,3),
(20,5,'XL',1300.00,4),
(21,6,'S',NULL,1),
(22,6,'M',NULL,2),
(23,6,'L',1030.00,3),
(24,6,'XL',1080.00,4),
(25,7,'S',NULL,1),
(26,7,'M',NULL,2),
(27,7,'L',NULL,3),
(28,7,'XL',900.00,4),
(29,7,'XXL',950.00,5),
(30,8,'S',NULL,1),
(31,8,'M',NULL,2),
(32,8,'L',NULL,3),
(33,8,'XL',1040.00,4),
(34,8,'XXL',1090.00,5),
(35,9,'4-5y',NULL,1),
(36,9,'6-7y',NULL,2),
(37,9,'8-9y',1210.00,3),
(38,9,'10-11y',1270.00,4),
(39,10,'4-5y',NULL,1),
(40,10,'6-7y',NULL,2),
(41,10,'8-9y',680.00,3),
(42,10,'10-11y',720.00,4),
(43,11,'S/M',NULL,1),
(44,11,'L/XL',940.00,2),
(45,12,'S/M',NULL,1),
(46,12,'L/XL',810.00,2);
/*!40000 ALTER TABLE `product_sizes` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) NOT NULL,
  `name_en` varchar(190) NOT NULL,
  `name_ar` varchar(190) NOT NULL,
  `desc_en` text DEFAULT NULL,
  `desc_ar` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `old_price` decimal(10,2) DEFAULT NULL,
  `category` varchar(40) NOT NULL,
  `subcategory` varchar(40) DEFAULT NULL,
  `sub_group` varchar(40) DEFAULT NULL,
  `badge_en` varchar(60) DEFAULT NULL,
  `badge_ar` varchar(60) DEFAULT NULL,
  `color` varchar(40) DEFAULT NULL,
  `image` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  KEY `idx_products_category` (`category`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES
(1,'bloom-maxi-dress','Bloom Maxi Dress','فستان بلوم ماكسي','A flowing watercolor maxi in silky satin. Bias-cut for a fluid drape that moves with you.','فستان ماكسي بألوان مائية من الساتان الحريري. قصة منحرفة لانسيابية تتحرك معكِ.',1290.00,1650.00,'women','dresses','summer','Bestseller','الأكثر مبيعاً','var(--color-finch-magenta)','/assets/products/women-1.jpg',1,1,'2026-05-30 19:34:04'),
(2,'fruit-punch-dress','Fruit Punch Dress','فستان فروت بانش','Bold tropical brushstrokes on lightweight crepe. Made for golden-hour photos.','ضربات فرشاة استوائية جريئة على الكريب الخفيف. مصمم لصور وقت الغروب.',1450.00,NULL,'women','dresses','summer','New','جديد','var(--color-finch-coral)','/assets/products/women-2.jpg',1,1,'2026-05-30 19:34:04'),
(3,'tropic-pink-blouse','Tropic Pink Blouse','بلوزة تروبيك بينك','Airy pink blouse with a relaxed silhouette and gentle gradient print.','بلوزة وردية خفيفة بقصة مريحة وطبعة متدرجة ناعمة.',690.00,890.00,'women','blouses','summer',NULL,NULL,'var(--color-finch-red)','/assets/products/women-3.jpg',1,0,'2026-05-30 19:34:04'),
(4,'sunshine-blouse','Sunshine Blouse','بلوزة صن شاين','Sunny color-pop blouse that brightens any outfit. Soft breathable fabric.','بلوزة بألوان مشرقة تضيء أي إطلالة. خامة ناعمة قابلة للتنفس.',720.00,NULL,'women','blouses','summer','New','جديد','var(--color-finch-yellow)','/assets/products/women-4.jpg',1,0,'2026-05-30 19:34:04'),
(5,'colorblock-set','Colorblock Set','طقم كولور بلوك','Two-piece colorblock set — crop top and matching skirt. Mix, match, repeat.','طقم من قطعتين كولور بلوك — توب وتنورة متناسقة. نسقي وكرري.',1180.00,NULL,'women','sets','summer','Set','طقم','var(--color-finch-teal)','/assets/products/set-1.jpg',1,1,'2026-05-30 19:34:04'),
(6,'sunset-short-set','Sunset Short Set','طقم صن سيت','Breezy sunset-toned short set. Perfect for warm Egyptian evenings.','طقم شورت بدرجات الغروب. مثالي للأمسيات المصرية الدافئة.',980.00,1290.00,'women','sets','summer',NULL,NULL,'var(--color-finch-blue)','/assets/products/set-2.jpg',1,0,'2026-05-30 19:34:04'),
(7,'cuban-print-shirt','Cuban Print Shirt','قميص كوبان برينت','Relaxed Cuban-collar shirt with vivid all-over print.','قميص بياقة كوبية مريحة وطبعة حيوية بالكامل.',850.00,NULL,'men','tshirts','all','New','جديد','var(--color-finch-blue)','/assets/products/men-1.jpg',1,0,'2026-05-30 19:34:04'),
(8,'crepe-art-shirt','Crepe Art Shirt','قميص كريب آرت','Artistic crepe shirt with painterly color washes. Lightweight and cool.','قميص كريب فني بتدرجات لونية. خفيف ومنعش.',990.00,NULL,'men','tshirts','all',NULL,NULL,'var(--color-finch-violet)','/assets/products/men-2.jpg',1,0,'2026-05-30 19:34:04'),
(9,'watercolor-puffer','Watercolor Puffer','جاكيت ووتر كلر','Cozy watercolor puffer for kids. Warm, water-resistant, full of color.','جاكيت أطفال دافئ بألوان مائية. مقاوم للماء ومليء بالألوان.',1150.00,NULL,'girls','jackets','all','Kids','أطفال','var(--color-finch-teal)','/assets/products/girls-1.jpg',1,0,'2026-05-30 19:34:04'),
(10,'rainbow-hoodie','Rainbow Hoodie','هودي رينبو','Soft rainbow hoodie with a fuzzy fleece interior. Kids favorite.','هودي رينبو ناعم ببطانة فليس. المفضل للأطفال.',640.00,820.00,'girls','hoodies','all',NULL,NULL,'var(--color-finch-lime)','/assets/products/girls-2.jpg',1,0,'2026-05-30 19:34:04'),
(11,'color-block-kaftan','Color Block Kaftan','قفطان كولور بلوك','Flowy beach kaftan in bold colorblocks. Throw it on over swimwear.','قفطان بحر انسيابي بألوان جريئة. ارتديه فوق ملابس السباحة.',890.00,NULL,'beach','women','all','Beach','بحر','var(--color-finch-teal)','/assets/products/beach-1.jpg',1,0,'2026-05-30 19:34:04'),
(12,'rainbow-beach-robe','Rainbow Beach Robe','روب بحر رينبو','Lightweight rainbow beach robe. Quick-dry and endlessly colorful.','روب بحر رينبو خفيف. سريع الجفاف ومليء بالألوان.',760.00,NULL,'beach','matching','all',NULL,NULL,'var(--color-finch-coral)','/assets/products/beach-2.jpg',1,0,'2026-05-30 19:34:04'),
(13,'neon-swirl-hoodie','Neon Swirl Hoodie','Ù‡ÙˆØ¯ÙŠ Ù†ÙŠÙˆÙ† Ø³ÙˆÙŠØ±Ù„','Cozy fleece hoodie in a bold tie-dye swirl.','Ù‡ÙˆØ¯ÙŠ Ù‚Ø·Ù† Ø®Ø§Ù…Ø© Ø¯Ø§ÙØ¦Ø© Ø¨Ø·Ø¨Ø¹Ø© ØªØ§ÙŠ Ø¯Ø§ÙŠ Ø¬Ø±ÙŠØ¦Ø©.',650.00,820.00,'women','hoodies','winter','Hot','Ø±Ø§Ø¦Ø¬','#FF3B6B','/assets/products/women-hoodie-1.jpg',1,1,'2026-05-30 21:21:47'),
(14,'rainbow-pleated-skirt','Rainbow Pleated Skirt','ØªÙ†ÙˆØ±Ø© Ø¨Ù„ÙŠØ³ÙŠÙ‡ Ù‚ÙˆØ³ Ù‚Ø²Ø­','Flowy pleated midi skirt in vivid rainbow stripes.','ØªÙ†ÙˆØ±Ø© Ù…ÙŠØ¯ÙŠ Ø¨Ù„ÙŠØ³ÙŠÙ‡ Ø¨Ø®Ø·ÙˆØ· Ù‚ÙˆØ³ Ù‚Ø²Ø­ Ø²Ø§Ù‡ÙŠØ©.',540.00,NULL,'women','skirts','summer',NULL,NULL,'#FFC53D','/assets/products/women-skirt-1.jpg',1,1,'2026-05-30 21:21:47'),
(15,'color-denim-jacket','Color Pop Denim Jacket','Ø¬Ø§ÙƒÙŠØª Ø¯Ù†ÙŠÙ… Ù…Ù„ÙˆÙ†','Stretch denim jacket in a fresh summer colour.','Ø¬Ø§ÙƒÙŠØª Ø¯Ù†ÙŠÙ… Ø§Ø³ØªØ±ØªØ´ Ø¨Ù„ÙˆÙ† ØµÙŠÙÙŠ Ù…Ù†Ø¹Ø´.',780.00,NULL,'women','jackets','winter','New','Ø¬Ø¯ÙŠØ¯','#3B6BFF','/assets/products/women-jacket-1.jpg',1,0,'2026-05-30 21:21:47'),
(16,'sunset-graphic-tee','Sunset Graphic Tee','ØªÙŠØ´ÙŠØ±Øª Ø³Ù† Ø³Øª','Soft cotton tee with a retro sunset print.','ØªÙŠØ´ÙŠØ±Øª Ù‚Ø·Ù† Ù†Ø§Ø¹Ù… Ø¨Ø·Ø¨Ø¹Ø© ØºØ±ÙˆØ¨ Ø±ÙŠØªØ±Ùˆ.',320.00,400.00,'women','tshirts','summer','Sale','ØªØ®ÙÙŠØ¶','#FF6A4D','/assets/products/women-tshirt-1.jpg',1,0,'2026-05-30 21:21:47'),
(17,'rainbow-knit-cardigan','Rainbow Knit Cardigan','ÙƒØ§Ø±Ø¯ÙŠØ¬Ø§Ù† ØªØ±ÙŠÙƒÙˆ Ù‚ÙˆØ³ Ù‚Ø²Ø­','Chunky knit cardigan in rainbow stripes.','ÙƒØ§Ø±Ø¯ÙŠØ¬Ø§Ù† ØªØ±ÙŠÙƒÙˆ Ø³Ù…ÙŠÙƒ Ø¨Ø®Ø·ÙˆØ· Ù‚ÙˆØ³ Ù‚Ø²Ø­.',690.00,NULL,'women','cardigans','summer',NULL,NULL,'#C13BCB','/assets/products/women-cardigan-1.jpg',1,0,'2026-05-30 21:21:47'),
(18,'cozy-color-knit','Cozy Color Knit','ØªØ±ÙŠÙƒÙˆ ÙƒÙˆØ²ÙŠ Ù…Ù„ÙˆÙ†','Soft oversized knit in dreamy pastel waves.','ØªØ±ÙŠÙƒÙˆ Ù†Ø§Ø¹Ù… ÙˆØ§Ø³Ø¹ Ø¨Ù…ÙˆØ¬Ø§Øª Ø¨Ø§Ø³ØªÙŠÙ„ Ø­Ø§Ù„Ù…Ø©.',720.00,NULL,'women','jackets','summer',NULL,NULL,'#8B5CF6','/assets/products/women-coat-1.jpg',1,0,'2026-05-30 21:21:47'),
(19,'rainbow-girls-jumpsuit','Rainbow Girls Jumpsuit','Ø£ÙˆÙØ±ÙˆÙ„ Ø¨Ù†Ø§ØªÙŠ Ù‚ÙˆØ³ Ù‚Ø²Ø­','Sleeveless rainbow jumpsuit with ruffle straps.','Ø£ÙˆÙØ±ÙˆÙ„ Ø¨Ù†Ø§ØªÙŠ Ø¨Ø¯ÙˆÙ† Ø£ÙƒÙ…Ø§Ù… Ø¨Ø­Ù…Ø§Ù„Ø§Øª ÙƒØ´ÙƒØ´.',380.00,NULL,'girls','jumpsuits','all','New','Ø¬Ø¯ÙŠØ¯','#5FD068','/assets/products/girls-jumpsuit-1.jpg',1,1,'2026-05-30 21:21:47'),
(20,'neon-abstract-mens-tee','Neon Abstract Tee','ØªÙŠØ´ÙŠØ±Øª Ù†ÙŠÙˆÙ† Ù…Ø¬Ø±Ø¯','Men\'s 3D-print neon abstract graphic tee.','ØªÙŠØ´ÙŠØ±Øª Ø±Ø¬Ø§Ù„ÙŠ Ø¨Ø·Ø¨Ø¹Ø© Ù†ÙŠÙˆÙ† Ù…Ø¬Ø±Ø¯Ø© Ø«Ù„Ø§Ø«ÙŠØ© Ø§Ù„Ø£Ø¨Ø¹Ø§Ø¯.',360.00,NULL,'men','tshirts','all','Hot','Ø±Ø§Ø¦Ø¬','#19C5C5','/assets/products/men-tshirt-new-1.jpg',1,1,'2026-05-30 21:21:47'),
(21,'tropic-tiedye-hoodie','Tropic Tie-Dye Hoodie','Ù‡ÙˆØ¯ÙŠ ØªØ±ÙˆØ¨ÙŠÙƒ ØªØ§ÙŠ Ø¯Ø§ÙŠ','Men\'s pullover hoodie in tropical tie-dye.','Ù‡ÙˆØ¯ÙŠ Ø±Ø¬Ø§Ù„ÙŠ Ø¨Ø·Ø¨Ø¹Ø© ØªØ§ÙŠ Ø¯Ø§ÙŠ Ø§Ø³ØªÙˆØ§Ø¦ÙŠØ©.',640.00,NULL,'men','hoodies','all',NULL,NULL,'#FFC53D','/assets/products/men-hoodie-1.jpg',1,0,'2026-05-30 21:21:47');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(120) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `provider` varchar(20) DEFAULT NULL,
  `provider_id` varchar(190) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'Demo User','demo@gouldianfinch.com','01000000000','$2y$10$alwhsz/kQgJMMKJe0zq5zudkOWc0ztljukfbziRDfLuC6Mrjet9Bi',NULL,NULL,NULL,'2026-05-30 19:34:04'),
(3,'Test User','test20142@gf.com',NULL,'$2y$10$0vgbQFmfJzn3j/rr5wfMSO8w/aXZSjPlD1IbDVEU1cY3ohSNB1hV2',NULL,NULL,NULL,'2026-05-30 20:00:57'),
(4,'Test 1','kabqreno@gmail.com','01033024192','$2y$10$vpcaMKwFYUw3VduyQF21C.8YWfZCSX8OrXOPjtdMqIlaln4thLsN.',NULL,NULL,NULL,'2026-05-30 20:11:23');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `wishlist_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlist_items` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(10) unsigned NOT NULL,
  `product_id` int(10) unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_wish` (`user_id`,`product_id`),
  KEY `fk_wish_product` (`product_id`),
  CONSTRAINT `fk_wish_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_wish_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `wishlist_items` WRITE;
/*!40000 ALTER TABLE `wishlist_items` DISABLE KEYS */;
INSERT INTO `wishlist_items` VALUES
(2,3,2,'2026-05-30 20:01:45');
/*!40000 ALTER TABLE `wishlist_items` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;


SET foreign_key_checks = 1;
