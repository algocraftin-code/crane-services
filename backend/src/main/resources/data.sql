INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'ACE FX 150 Farana', 'FARANA', '[CAPACITY_TONS]', '[BOOM_LENGTH]', 'AVAILABLE',
       'Pick-and-carry Farana crane for heavy structural erection and steel lifting.',
       'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'ACE FX 150 Farana');

INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'Escorts Hydra 14', 'HYDRA', '[CAPACITY_TONS]', '[BOOM_LENGTH]', 'AVAILABLE',
       'Articulated Hydra crane suited for industrial loading, unloading, and plant logistics.',
       'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'Escorts Hydra 14');
