INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'Escorts F15 4x4 Farana', 'FARANA', '14 Tons', '18.2m Telescopic', 'AVAILABLE',
       '4x4 pick-and-carry Escorts F15 crane built for rugged site mobility, PEB steel erection, and heavy pipeline lifts.',
       '/images/escorts-f15-fleet.jpg'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'Escorts F15 4x4 Farana');

INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'ACE 14XW Hydra', 'HYDRA', '14 Tons', '14.0m Hydraulic', 'AVAILABLE',
       'Agile ACE 14XW crane suited for industrial shed truss erection, yard shifting, and factory operations.',
       '/images/ace-14xw-truss.jpg'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'ACE 14XW Hydra');

INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'ACE 12XW Hydra', 'HYDRA', '12 Tons', '12.0m Hydraulic', 'AVAILABLE',
       'Precision 12-ton ACE crane ideal for DG generator placement, transformer unloading, and compact industrial bays.',
       '/images/ace-12xw-dg-lift.jpg'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'ACE 12XW Hydra');

INSERT INTO cranes (model_name, type, capacity, boom_length, status, description, image_url)
SELECT 'Escorts F-15 Utility & Basket', 'FARANA', '15 Tons', '18.5m + Man-Basket', 'ON_DUTY',
       'Versatile Escorts F-15 rig equipped for heavy plant maintenance, high-reach aerial basket work, and industrial erection.',
       '/images/escorts-f15-basket.jpg'
WHERE NOT EXISTS (SELECT 1 FROM cranes WHERE model_name = 'Escorts F-15 Utility & Basket');
