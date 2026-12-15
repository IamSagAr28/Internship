-- ============================================================
-- WorldNest Holidays - MySQL Database Schema & Initial Data
-- Prepared for Hostinger MySQL Database / phpMyAdmin
-- ============================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- --------------------------------------------------------
-- Table structure for `packages`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `packages` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `days` VARCHAR(50) NOT NULL,
  `persons` VARCHAR(50) NOT NULL,
  `price` VARCHAR(50) NOT NULL,
  `image` TEXT NOT NULL,
  `rating` DECIMAL(3,2) DEFAULT 5.00,
  `reviews` INT(11) DEFAULT 0,
  `categories` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `blogs`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `blogs` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `excerpt` TEXT DEFAULT NULL,
  `content` LONGTEXT DEFAULT NULL,
  `image` TEXT NOT NULL,
  `author` VARCHAR(100) DEFAULT 'WorldNest Team',
  `date` VARCHAR(100) DEFAULT NULL,
  `category` VARCHAR(100) DEFAULT 'Travel Guide',
  `tags` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `gallery`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `gallery` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `image` TEXT NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Destinations',
  `location` VARCHAR(255) DEFAULT '',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `destinations`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `destinations` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `tagline` VARCHAR(255) DEFAULT '',
  `description` TEXT DEFAULT NULL,
  `image` TEXT NOT NULL,
  `heroImage` TEXT DEFAULT NULL,
  `tourCount` INT(11) DEFAULT 0,
  `startingPrice` VARCHAR(50) DEFAULT '',
  `highlights` JSON DEFAULT NULL,
  `isPopular` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `inquiries`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `inquiries` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `type` VARCHAR(50) DEFAULT 'Booking',
  `name` VARCHAR(150) NOT NULL,
  `mobile` VARCHAR(50) DEFAULT '',
  `email` VARCHAR(150) DEFAULT '',
  `package` VARCHAR(255) DEFAULT '',
  `travelDate` VARCHAR(100) DEFAULT '',
  `guests` VARCHAR(50) DEFAULT '1',
  `message` TEXT DEFAULT NULL,
  `status` VARCHAR(50) DEFAULT 'Pending',
  `createdAt` VARCHAR(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `settings`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_value` TEXT DEFAULT NULL,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- INITIAL DATA SEEDING
-- --------------------------------------------------------

-- Default Settings (Admin Login Credentials & Site Contact)
INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('siteName', 'WorldNest Holidays'),
('siteTagline', 'Your Gateway to Extraordinary Journeys'),
('contactPhone', '+91 98765 43210'),
('contactEmail', 'info@worldnestholidays.com'),
('whatsappNumber', '919876543210'),
('adminUsername', 'admin'),
('adminPassword', 'admin123'),
('address', 'Suite 402, Royal Travel Plaza, MG Road, Kochi, Kerala 682016')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

-- Initial Packages Seed
INSERT INTO `packages` (`id`, `title`, `location`, `days`, `persons`, `price`, `image`, `rating`, `reviews`, `categories`) VALUES
(1, 'Whispers of Kerala Backwaters (Budget)', 'Kochi, Munnar, Thekkady, Alleppey', '5N/6D', '2-6', '₹17,999', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600', 5.00, 298, '["Domestic", "Family", "Budget"]'),
(2, 'Emerald Hills & Houseboat Escape (Standard)', 'Munnar, Thekkady, Alleppey, Kochi', '5N/6D', '2-6', '₹22,999', 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600', 5.00, 342, '["Domestic", "Family", "Standard"]'),
(3, 'God\'s Own Luxury Hideaway (Luxury)', 'Kochi, Munnar, Thekkady, Premium Houseboat', '5N/6D', '2-4', '₹32,999', 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=600', 5.00, 267, '["Domestic", "Honeymoon", "Luxury"]'),
(4, 'Desert Diaries of Rajasthan (Budget)', 'Jaipur, Jodhpur, Jaisalmer, Udaipur', '6N/7D', '2-6', '₹21,999', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600', 5.00, 201, '["Domestic", "Group", "Budget"]'),
(5, 'Forts, Palaces & Royal Tales (Standard)', 'Jaipur, Jodhpur, Udaipur', '6N/7D', '2-6', '₹27,999', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600', 5.00, 187, '["Domestic", "Family", "Standard"]'),
(6, 'Maharaja\'s Grand Heritage Sojourn (Luxury)', 'Jaipur, Jodhpur, Udaipur (Palace Hotels)', '6N/7D', '2-4', '₹39,999', 'https://images.unsplash.com/photo-1524230659092-07f99a75c013?q=80&w=600', 5.00, 156, '["Domestic", "Luxury"]'),
(7, 'Mist & Mountains Volvo Getaway', 'Delhi - Manali - Delhi', '5N/6D', '2-8', '₹16,999', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600', 5.00, 312, '["Domestic", "Budget", "Group"]'),
(8, 'Himalayan Love & Leisure Volvo Tour', 'Delhi - Shimla - Manali - Delhi', '5N/6D', '2-8', '₹22,999', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=600', 5.00, 289, '["Domestic", "Honeymoon", "Standard"]'),
(9, 'Scenic Shimla Manali Cab Tour', 'Chandigarh/Delhi - Shimla - Manali', '5N/6D', '2-6', '₹24,999', 'https://images.unsplash.com/photo-1562979314-bee7453e911c?q=80&w=600', 5.00, 245, '["Domestic", "Family", "Standard"]'),
(10, 'Snow Peaks Luxury Cab Escape', 'Manali', '5N/6D', '2-4', '₹34,999', 'https://images.unsplash.com/photo-1605649487212-47d4665a6a35?q=80&w=600', 5.00, 198, '["Domestic", "Luxury"]')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

-- Initial Blogs Seed
INSERT INTO `blogs` (`id`, `title`, `excerpt`, `content`, `image`, `author`, `date`, `category`, `tags`) VALUES
(1, '10 Essential Travel Tips for Kerala Backwaters', 'Planning a trip to God\'s Own Country? Here are the top insider secrets for an unforgettable houseboat experience in Alleppey.', 'Kerala\'s tranquil backwaters are world-famous. Staying on an authentic Kettuvallam (traditional houseboat) drifting past emerald palm groves, water lilies, and quiet villages offers peace like nowhere else. Make sure to book a private deluxe or luxury houseboat with air conditioning and authentic Kerala seafood meals.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600', 'WorldNest Team', 'Jul 15, 2025', 'Travel Tips', '["Kerala", "Houseboat", "Budget"]'),
(2, 'The Ultimate Rajasthan Cultural Circuit Guide', 'Discover royal palaces, vibrant bazaars, and golden sand dunes in Jaipur, Jodhpur, and Jaisalmer.', 'Rajasthan is an enchanting realm of historic forts, opulent palaces, and desert festivals. When visiting Jaipur, do not miss Amber Fort, Hawa Mahal, and the colorful markets of Johari Bazaar. In Jaisalmer, spend an unforgettable night under the starry desert sky at Sam Sand Dunes.', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600', 'WorldNest Team', 'Jun 28, 2025', 'Destination Guide', '["Rajasthan", "Heritage", "Culture"]')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

-- Initial Gallery Seed
INSERT INTO `gallery` (`id`, `title`, `image`, `category`, `location`) VALUES
(1, 'Alleppey Houseboat Cruise', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600', 'Nature', 'Alleppey, Kerala'),
(2, 'Amber Fort View', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600', 'Heritage', 'Jaipur, Rajasthan'),
(3, 'Solang Valley Snow Mountain', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600', 'Adventure', 'Manali, Himachal')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);

-- Initial Destinations Seed
INSERT INTO `destinations` (`id`, `name`, `tagline`, `description`, `image`, `heroImage`, `tourCount`, `startingPrice`, `highlights`, `isPopular`) VALUES
('kerala', 'Kerala', 'God\'s Own Country', 'Explore serene backwaters, tea gardens in Munnar, and pristine beaches of Kovalam.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600', 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1200', 3, '₹17,999', '["Backwater Cruise", "Munnar Tea Estates", "Spice Gardens", "Kathakali Shows"]', 1),
('rajasthan', 'Rajasthan', 'Land of Kings & Palaces', 'Immerse in royal heritage, grand forts, colorful bazaars, and Thar desert safaris.', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200', 3, '₹21,999', '["Amber Fort Jaipur", "Jaisalmer Desert Camp", "Udaipur Lake Palace", "Jodhpur Blue City"]', 1),
('himachal', 'Himachal Pradesh', 'Land of Snow & Pine', 'Breathe crisp mountain air in Manali, Shimla, and Kasol surrounded by snow peaks.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200', 4, '₹16,999', '["Solang Valley Snow", "Rohtang Pass", "Shimla Mall Road", "Atal Tunnel"]', 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
