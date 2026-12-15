<?php
require_once 'config/database.php';

$blogs = [
    [
        'title' => 'Choosing the proper windows will help you avoid the monsoon blues!',
        'excerpt' => 'We sigh with relief from the summer heat as the season changes and when the rains arrive. But along with the fresh downpour, showers also bring worries regarding furniture damage and window leaks.',
        'image_url' => 'https://prominance.com/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-11-at-4.52.17-PM.jpeg',
        'content' => 'We sigh with relief from the summer heat as the season changes and when the rains arrive. But along with the fresh downpour, showers also bring worries regarding furniture damage and window leaks. This post explains how uPVC windows prevent leakage, resist corrosion and termites, and provide noise reduction during the monsoon season. It highlights that uPVC profiles are water-tight and weather-proof, making them ideal for heavy rains.'
    ],
    [
        'title' => 'Can uPVC Windows Last for a Lifetime?',
        'excerpt' => 'uPVC stands for Unplasticized Polyvinyl Chloride, a lightweight plastic used in windows and doors. They are incredibly robust and long-lasting, remaining constant in size and shape for decades.',
        'image_url' => 'https://prominance.com/wp-content/uploads/2023/08/WhatsApp-Image-2023-08-04-at-6.37.43-PM.jpeg',
        'content' => 'uPVC stands for Unplasticized Polyvinyl Chloride, a lightweight plastic used in windows and doors. They are incredibly robust and long-lasting, remaining constant in size and shape for decades. The blog discusses the lifespan of uPVC windows, which typically ranges from 20 to 35 years. It covers factors affecting longevity, such as material quality and maintenance, and identifies signs that a window needs replacement, like discoloration or condensation.'
    ],
    [
        'title' => 'Unveiling the Seamless Blend of Style and Durability through Laminated uPVC Doors and Windows',
        'excerpt' => 'Laminated uPVC doors and windows have gained significant popularity by combining style, durability, and energy efficiency. They mimic the look of traditional wood without the high maintenance.',
        'image_url' => 'https://prominance.com/wp-content/uploads/2023/07/WhatsApp-Image-2023-07-31-at-7.02.01-PM.jpeg',
        'content' => 'Laminated uPVC doors and windows have gained significant popularity by combining style, durability, and energy efficiency. They mimic the look of traditional wood without the high maintenance. This article explores the benefits of lamination, which adds decorative layers (like wood grain) while protecting against UV rays and scratches. It highlights their security features, multi-point locking systems, and environmental friendliness.'
    ],
    [
        'title' => 'Discover the perfect blend of style and functionality with Tilt & Turn Windows',
        'excerpt' => 'Your house is a place of solace, and selecting the proper set of windows is critical. Tilt and turn uPVC windows provide houses with a useful and contemporary touch, opening inward for better ventilation and safety.',
        'image_url' => 'https://prominance.com/wp-content/uploads/2023/07/WhatsApp-Image-2023-07-27-at-1.03.32-PM.jpeg',
        'content' => 'Your house is a place of solace, and selecting the proper set of windows is critical. Tilt and turn uPVC windows provide houses with a useful and contemporary touch, opening inward for better ventilation and safety. The post details how tilt and turn windows operate with a dual-action handle. Advantages include flexible ventilation, high security, and suitability for compact spaces. They are noted for superior air sealing compared to sliding or hung windows.'
    ],
    [
        'title' => 'What makes uPVC SLIDING DOORS ideal for office spaces?',
        'excerpt' => 'uPVC sliding doors and windows are a cutting-edge innovation that enhances the beauty of any office. They glide horizontally along channels, saving floor space while providing thermal and acoustic insulation.',
        'image_url' => 'https://prominance.com/wp-content/uploads/2023/07/WhatsApp-Image-2023-07-25-at-12.22.26-PM.jpeg',
        'content' => 'uPVC sliding doors and windows are a cutting-edge innovation that enhances the beauty of any office. They glide horizontally along channels, saving floor space while providing thermal and acoustic insulation. This blog focuses on why sliding doors are a top choice for offices, emphasizing natural light, space efficiency, and sound insulation. They are customizable, easy to maintain, and equipped with multi-point locking mechanisms for security.'
    ]
];

try {
    $pdo = getDBConnection();
    $stmt = $pdo->prepare("INSERT INTO blogs (title, excerpt, content, image_url) VALUES (?, ?, ?, ?)");
    
    foreach ($blogs as $blog) {
        $stmt->execute([
            $blog['title'],
            $blog['excerpt'],
            $blog['content'],
            $blog['image_url']
        ]);
        echo "Inserted: " . $blog['title'] . "<br>";
    }
    echo "All blogs inserted successfully!";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
