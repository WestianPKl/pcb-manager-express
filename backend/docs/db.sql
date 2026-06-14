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

-- Dumping structure for table pcb_manager_dev.device
CREATE TABLE IF NOT EXISTS `device` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `serial_number` varchar(255) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `pcb_id` int NOT NULL,
  `created_by_id` int NOT NULL,
  `updated_by_id` int NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_device_creator_idx` (`created_by_id`),
  KEY `fk_device_editor_idx` (`updated_by_id`),
  KEY `fk_device_pcb_idx` (`pcb_id`),
  CONSTRAINT `fk_device_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_device_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_device_pcb` FOREIGN KEY (`pcb_id`) REFERENCES `pcb` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory
CREATE TABLE IF NOT EXISTS `inventory` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) DEFAULT NULL,
  `manufacturer_number` varchar(200) DEFAULT NULL,
  `parameters` varchar(200) DEFAULT NULL,
  `comment` varchar(255) DEFAULT NULL,
  `low_threshold` int DEFAULT '0',
  `inventory_type_id` int DEFAULT NULL,
  `inventory_surface_mount_id` int DEFAULT NULL,
  `inventory_package_id` int DEFAULT NULL,
  `inventory_shop_id` int DEFAULT NULL,
  `created_by_id` int DEFAULT NULL,
  `updated_by_id` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_inventory` (`name`,`manufacturer_number`),
  KEY `fk_inventory_inventory_package_idx` (`inventory_package_id`),
  KEY `fk_inventory_inventory_surface_mount_idx` (`inventory_surface_mount_id`),
  KEY `fk_inventory_inventory_type_idx` (`inventory_type_id`),
  KEY `fk_inventory_inventory_shop_idx` (`inventory_shop_id`),
  KEY `fk_inventory_creator_idx` (`created_by_id`),
  KEY `fk_inventory_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_inventory_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_inventory_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_inventory_inventory_package` FOREIGN KEY (`inventory_package_id`) REFERENCES `inventory_package` (`id`),
  CONSTRAINT `fk_inventory_inventory_shop` FOREIGN KEY (`inventory_shop_id`) REFERENCES `inventory_shop` (`id`),
  CONSTRAINT `fk_inventory_inventory_surface_mount` FOREIGN KEY (`inventory_surface_mount_id`) REFERENCES `inventory_surface_mount` (`id`),
  CONSTRAINT `fk_inventory_inventory_type` FOREIGN KEY (`inventory_type_id`) REFERENCES `inventory_type` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=468 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_package
CREATE TABLE IF NOT EXISTS `inventory_package` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=129 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_shop
CREATE TABLE IF NOT EXISTS `inventory_shop` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_stock
CREATE TABLE IF NOT EXISTS `inventory_stock` (
  `inventory_id` int NOT NULL,
  `quantity` int NOT NULL,
  `updated_by_id` int DEFAULT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`inventory_id`),
  KEY `fk_inventory_stock_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_inventory_stock_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_inventory_stock_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_stock_movement
CREATE TABLE IF NOT EXISTS `inventory_stock_movement` (
  `id` int NOT NULL AUTO_INCREMENT,
  `inventory_id` int NOT NULL,
  `delta` int NOT NULL,
  `reason` enum('initial','purchase','production','correction','adjustment') NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  `created_by_id` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_inventory_stock_movement_inventory_idx` (`inventory_id`),
  KEY `fk_inventory_stock_movement_creator_idx` (`created_by_id`),
  CONSTRAINT `fk_inventory_stock_movement_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_inventory_stock_movement_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=379 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_surface_mount
CREATE TABLE IF NOT EXISTS `inventory_surface_mount` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.inventory_type
CREATE TABLE IF NOT EXISTS `inventory_type` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=88 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.pcb
CREATE TABLE IF NOT EXISTS `pcb` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `revision` varchar(45) NOT NULL,
  `top_url` varchar(255) DEFAULT NULL,
  `bottom_url` varchar(255) DEFAULT NULL,
  `comment` varchar(255) DEFAULT NULL,
  `verified` tinyint DEFAULT '0',
  `created_by_id` int DEFAULT NULL,
  `updated_by_id` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_pcb_key` (`name`,`revision`),
  KEY `fk_pcb_creator_idx` (`created_by_id`),
  KEY `fk_pcb_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_pcb_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_pcb_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.pcb_bom_items
CREATE TABLE IF NOT EXISTS `pcb_bom_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pcb_id` int NOT NULL,
  `inventory_id` int NOT NULL,
  `qty_per_board` int NOT NULL,
  `designators` varchar(255) DEFAULT NULL,
  `value_spec` varchar(255) DEFAULT NULL,
  `allow_substitute` tinyint DEFAULT '0',
  `comment` varchar(255) DEFAULT NULL,
  `created_by_id` int DEFAULT NULL,
  `updated_by_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_pcb_bom_items` (`pcb_id`,`inventory_id`),
  KEY `fk_pcb_bom_items_pcb_idx` (`pcb_id`),
  KEY `pcb_bom_items_inventory_idx` (`inventory_id`),
  KEY `fk_pcb_bom_items_creator_idx` (`created_by_id`),
  KEY `fk_pcb_bom_items_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_pcb_bom_items_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_pcb_bom_items_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_pcb_bom_items_pcb` FOREIGN KEY (`pcb_id`) REFERENCES `pcb` (`id`),
  CONSTRAINT `pcb_bom_items_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.permission_access_level
CREATE TABLE IF NOT EXISTS `permission_access_level` (
  `access_level` int NOT NULL,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`access_level`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.permission_functionality
CREATE TABLE IF NOT EXISTS `permission_functionality` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.permissions
CREATE TABLE IF NOT EXISTS `permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  `functionality_id` int NOT NULL,
  `access_level_id` int NOT NULL,
  `created_by_id` int NOT NULL,
  `updated_by_id` int NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_permissions_creator_idx` (`created_by_id`),
  KEY `fk_permissions_editor_idx` (`updated_by_id`),
  KEY `fk_permissions_functionality_idx` (`functionality_id`),
  KEY `fk_permissions_access_level_idx` (`access_level_id`),
  CONSTRAINT `fk_permissions_access_level` FOREIGN KEY (`access_level_id`) REFERENCES `permission_access_level` (`access_level`),
  CONSTRAINT `fk_permissions_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_permissions_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.production_order_items
CREATE TABLE IF NOT EXISTS `production_order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `production_order_id` int NOT NULL,
  `inventory_id` int NOT NULL,
  `qty_per_board` int NOT NULL,
  `required_qty_total` int NOT NULL,
  `consumed_qty` int DEFAULT '0',
  `allow_substitute` tinyint DEFAULT '0',
  `designators` varchar(255) DEFAULT NULL,
  `status` enum('ok','low','missing') NOT NULL DEFAULT 'ok',
  `created_by_id` int DEFAULT NULL,
  `updated_by_id` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_production_order_items` (`production_order_id`,`inventory_id`),
  KEY `fk_production_order_items_production_order_idx` (`production_order_id`),
  KEY `fk_production_order_items_inventory_idx` (`inventory_id`),
  KEY `fk_production_order_items_creator_idx` (`created_by_id`),
  KEY `fk_production_order_items_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_production_order_items_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_production_order_items_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_production_order_items_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`),
  CONSTRAINT `fk_production_order_items_production_order` FOREIGN KEY (`production_order_id`) REFERENCES `production_orders` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.production_orders
CREATE TABLE IF NOT EXISTS `production_orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pcb_id` int NOT NULL,
  `quantity` int NOT NULL,
  `status` enum('planned','ready','reserved','in_assembly','produced','cancelled') NOT NULL DEFAULT 'planned',
  `created_by_id` int DEFAULT NULL,
  `updated_by_id` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_production_orders_pcb_idx` (`pcb_id`),
  KEY `fk_production_orders_creator_idx` (`created_by_id`),
  KEY `fk_production_orders_editor_idx` (`updated_by_id`),
  CONSTRAINT `fk_production_orders_creator` FOREIGN KEY (`created_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_production_orders_editor` FOREIGN KEY (`updated_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_production_orders_pcb` FOREIGN KEY (`pcb_id`) REFERENCES `pcb` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.session
CREATE TABLE IF NOT EXISTS `session` (
  `id` int NOT NULL AUTO_INCREMENT,
  `token_hash` varchar(255) NOT NULL,
  `user_id` int NOT NULL,
  `expires_at` datetime NOT NULL,
  `revoked_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_session_user_idx` (`user_id`),
  CONSTRAINT `fk_session_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=60 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.user_permissions
CREATE TABLE IF NOT EXISTS `user_permissions` (
  `user_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`user_id`,`permission_id`),
  KEY `fk_user_permissions_permissions_idx` (`permission_id`),
  CONSTRAINT `fk_user_permissions_permissions` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`),
  CONSTRAINT `fk_user_permissions_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

-- Dumping structure for table pcb_manager_dev.users
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `surname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `avatar_big` varchar(255) DEFAULT NULL,
  `reset_password_token` varchar(255) DEFAULT NULL,
  `reset_password_expires` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Data exporting was unselected.

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
