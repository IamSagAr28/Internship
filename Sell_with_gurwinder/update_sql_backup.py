import os

def update_sql_backup():
    backup_path = r"c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\sellwithgurvinder.com\database_backup.sql"
    
    with open(backup_path, "r", encoding="utf-16") as f:
        content = f.read()

    country_pages_sql = """
--
-- Table structure for table `country_pages`
--

DROP TABLE IF EXISTS `country_pages`;
CREATE TABLE `country_pages` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `country_name` varchar(255) NOT NULL,
  `country_code` varchar(10) DEFAULT NULL,
  `flag_emoji` varchar(20) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `hero_tag` varchar(255) DEFAULT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_desc` text DEFAULT NULL,
  `hero_bg_image` varchar(255) DEFAULT NULL,
  `stat1_num` varchar(50) DEFAULT NULL,
  `stat1_lbl` varchar(100) DEFAULT NULL,
  `stat2_num` varchar(50) DEFAULT NULL,
  `stat2_lbl` varchar(100) DEFAULT NULL,
  `stat3_num` varchar(50) DEFAULT NULL,
  `stat3_lbl` varchar(100) DEFAULT NULL,
  `stat4_num` varchar(50) DEFAULT NULL,
  `stat4_lbl` varchar(100) DEFAULT NULL,
  `strip_items` text DEFAULT NULL,
  `about_eyebrow` varchar(255) DEFAULT NULL,
  `about_h2` varchar(255) DEFAULT NULL,
  `about_lead` text DEFAULT NULL,
  `about_desc` text DEFAULT NULL,
  `area_cards` text DEFAULT NULL,
  `agent_focus` varchar(255) DEFAULT NULL,
  `agent_coverage` varchar(255) DEFAULT NULL,
  `agent_cities` varchar(255) DEFAULT NULL,
  `agent_license` varchar(255) DEFAULT NULL,
  `agent_response` varchar(255) DEFAULT NULL,
  `services_eyebrow` varchar(255) DEFAULT NULL,
  `services_h2` varchar(255) DEFAULT NULL,
  `services_lead` text DEFAULT NULL,
  `services_list` text DEFAULT NULL,
  `why_eyebrow` varchar(255) DEFAULT NULL,
  `why_h2` varchar(255) DEFAULT NULL,
  `why_lead` text DEFAULT NULL,
  `why_badges` text DEFAULT NULL,
  `why_points` text DEFAULT NULL,
  `faqs_list` text DEFAULT NULL,
  `cta_eyebrow` varchar(255) DEFAULT NULL,
  `cta_h2` varchar(255) DEFAULT NULL,
  `cta_desc` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `country_pages_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
"""

    county_pages_sql = """
--
-- Table structure for table `county_pages`
--

DROP TABLE IF EXISTS `county_pages`;
CREATE TABLE `county_pages` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `county_name` varchar(255) NOT NULL,
  `badge_num` varchar(20) DEFAULT NULL,
  `badge_text` varchar(255) DEFAULT NULL,
  `badge_emoji` varchar(20) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `hero_tag` varchar(255) DEFAULT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_desc` text DEFAULT NULL,
  `hero_bg_image` varchar(255) DEFAULT NULL,
  `stat1_num` varchar(50) DEFAULT NULL,
  `stat1_lbl` varchar(100) DEFAULT NULL,
  `stat2_num` varchar(50) DEFAULT NULL,
  `stat2_lbl` varchar(100) DEFAULT NULL,
  `stat3_num` varchar(50) DEFAULT NULL,
  `stat3_lbl` varchar(100) DEFAULT NULL,
  `stat4_num` varchar(50) DEFAULT NULL,
  `stat4_lbl` varchar(100) DEFAULT NULL,
  `strip_items` text DEFAULT NULL,
  `about_eyebrow` varchar(255) DEFAULT NULL,
  `about_h2` varchar(255) DEFAULT NULL,
  `about_lead` text DEFAULT NULL,
  `about_desc` text DEFAULT NULL,
  `area_cards` text DEFAULT NULL,
  `card_focus` varchar(255) DEFAULT NULL,
  `card_coverage` varchar(255) DEFAULT NULL,
  `card_cities` varchar(255) DEFAULT NULL,
  `agent_license` varchar(255) DEFAULT NULL,
  `agent_response` varchar(255) DEFAULT NULL,
  `services_eyebrow` varchar(255) DEFAULT NULL,
  `services_h2` varchar(255) DEFAULT NULL,
  `services_lead` text DEFAULT NULL,
  `services_list` text DEFAULT NULL,
  `why_eyebrow` varchar(255) DEFAULT NULL,
  `why_h2` varchar(255) DEFAULT NULL,
  `why_lead` text DEFAULT NULL,
  `why_badges` text DEFAULT NULL,
  `why_points` text DEFAULT NULL,
  `faqs_list` text DEFAULT NULL,
  `cta_eyebrow` varchar(255) DEFAULT NULL,
  `cta_h2` varchar(255) DEFAULT NULL,
  `cta_desc` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `county_pages_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
"""

    if "DROP TABLE IF EXISTS `county_pages`" not in content:
        content += "\n" + country_pages_sql + "\n" + county_pages_sql + "\n"
        with open(backup_path, "w", encoding="utf-16") as f:
            f.write(content)
        print("Updated database_backup.sql with county_pages and country_pages tables!")
    else:
        print("Tables already present in database_backup.sql.")

if __name__ == "__main__":
    update_sql_backup()
