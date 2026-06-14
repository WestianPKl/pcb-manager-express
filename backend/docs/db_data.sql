-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               9.1.0 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.14.0.7165
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Dumping data for table pcb_manager_dev.permission_access_level: ~4 rows (approximately)
INSERT INTO `permission_access_level` (`access_level`, `name`) VALUES
	(1, 'READ'),
	(2, 'WRITE'),
	(3, 'DELETE'),
	(4, 'ADMIN');

-- Dumping data for table pcb_manager_dev.permission_functionality: ~6 rows (approximately)
INSERT INTO `permission_functionality` (`id`, `name`, `description`) VALUES
	(1, 'admin', 'access to admin functionality'),
	(2, 'users', 'access to users functionality'),
	(3, 'devices', 'access to devices functionality'),
	(4, 'inventory', 'access to inventory functionality'),
	(5, 'pcb', 'access to pcb functionality'),
	(6, 'production', 'access to production functionality');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
