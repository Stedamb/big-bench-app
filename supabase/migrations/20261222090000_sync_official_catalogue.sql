-- Catalogue sync with bigbenchcommunityproject.org, 2026-12-22.

-- 1. Benches 465 to 487, plus 444, which reopened after its restyling.
INSERT INTO public.benches
  (id, name, slug, location, province, region, country, lat, lng, colors, image_url, source_marker_id, source_url, is_official)
VALUES
  (444, 'PIETRELCINA', '444-pietrelcina', 'PIETRELCINA, BN', 'BN', 'Campania', 'Italy', 41.185341, 14.837641, ARRAY['#7a6197', '#796196'], 'https://bigbenchcommunityproject.org/uploads/public/2609_3xx-pietrelcina-bn-.png', 683, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (465, 'VILLAMIROGLIO', '465-villamiroglio', 'VILLAMIROGLIO, AL', 'AL', 'Piedmont', 'Italy', 45.130449, 8.164546, ARRAY['#9b7f55', '#4b553f'], 'https://bigbenchcommunityproject.org/uploads/public/2758_xxx-villamiroglio-al-.png', 813, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (466, 'SILVI', '466-silvi', 'SILVI, TE', 'TE', 'Abruzzo', 'Italy', 42.562611, 14.081661, ARRAY['#d07d3d', '#3c7d85'], 'https://bigbenchcommunityproject.org/uploads/public/2759_xxx-silvi-te-.png', 802, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (467, 'CIVITELLA D''AGLIANO', '467-civitella-d-agliano', 'CIVITELLA D''AGLIANO, VT', 'VT', 'Lazio', 'Italy', 42.601333, 12.17425, ARRAY['#896535', '#896337'], 'https://bigbenchcommunityproject.org/uploads/public/2763_xxx-civitella-d-agliano-vt-.png', 796, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (468, 'FARRA DI SOLIGO', '468-farra-di-soligo', 'FARRA DI SOLIGO, TV', 'TV', 'Veneto', 'Italy', 45.908022, 12.119362, ARRAY['#dedfd6', '#ddddd4'], 'https://bigbenchcommunityproject.org/uploads/public/2764_3xx-farra-di-soligo-tv-.png', 742, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (469, 'PONZONE', '469-ponzone', 'PONZONE, AL', 'AL', 'Piedmont', 'Italy', 44.552201, 8.484173, ARRAY['#355939', '#d9d9d4'], 'https://bigbenchcommunityproject.org/uploads/public/2768_xxx-ponzone-al-.png', 801, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (470, 'GIAVENO', '470-giaveno', 'GIAVENO, TO', 'TO', 'Piedmont', 'Italy', 45.028152, 7.269575, ARRAY['#d9cb53', '#d8cb53'], 'https://bigbenchcommunityproject.org/uploads/public/2769_xxx-giaveno-to-.png', 811, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (471, 'ANCONA Conero', '471-ancona-conero', 'ANCONA Conero, AN', 'AN', 'Marche', 'Italy', 43.587348, 13.552883, ARRAY['#968cb4', '#948bb2'], 'https://bigbenchcommunityproject.org/uploads/public/2770_3xx-ancona-conero-an-.png', 738, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (472, 'SAN VITTORE DEL LAZIO', '472-san-vittore-del-lazio', 'SAN VITTORE DEL LAZIO, FR', 'FR', 'Lazio', 'Italy', 41.465, 13.944167, ARRAY['#bba336', '#376940'], 'https://bigbenchcommunityproject.org/uploads/public/2836_xxx-san-vittore-del-lazio-fr-_2026070612514541646.png', 806, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (473, 'TAGLIACOZZO Fraz. San Donato', '473-tagliacozzo-fraz-san-donato', 'TAGLIACOZZO Fraz. San Donato, AQ', 'AQ', 'Abruzzo', 'Italy', 42.09824, 13.28626, ARRAY['#788780', '#d9dad5'], 'https://bigbenchcommunityproject.org/uploads/public/2837_xxx-tagliacozzo-fraz.-san-donato-aq-_2026070711111021185.png', 815, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (474, 'VEROLI', '474-veroli', 'VEROLI, FR', 'FR', 'Lazio', 'Italy', 41.7219, 13.4027, ARRAY['#8b2e2b', '#c6a136'], 'https://bigbenchcommunityproject.org/uploads/public/2841_xxx-veroli-fr-_2026072014065351521.png', 807, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (475, 'FERRIERE', '475-ferriere', 'FERRIERE, PC', 'PC', 'Emilia-Romagna', 'Italy', 44.66675, 9.46076, ARRAY['#4374a4', '#4273a2'], 'https://bigbenchcommunityproject.org/uploads/public/2842_xxx-ferriere-pc-_2026072912574809022.png', 814, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (476, 'SERRONE', '476-serrone', 'SERRONE, FR', 'FR', 'Lazio', 'Italy', 41.846378, 13.106813, ARRAY['#3769a1', '#37689f'], 'https://bigbenchcommunityproject.org/uploads/public/2843_xxx-serrone-fr-a_2026072912582951910.png', 818, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (477, 'CERTALDO', '477-certaldo', 'CERTALDO, FI', 'FI', 'Tuscany', 'Italy', 43.56398, 11.04985, ARRAY['#5c2338', '#545449'], 'https://bigbenchcommunityproject.org/uploads/public/2844_3xx-certaldo-fi-_2026080416523903300.png', 708, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (478, 'MARENTINO', '478-marentino', 'MARENTINO, TO', 'TO', 'Piedmont', 'Italy', 45.06812, 7.867668, ARRAY['#303070', '#e5e54c'], 'https://bigbenchcommunityproject.org/uploads/public/2849_3xx-marentino-to-_2026090816384539447.png', 830, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (479, 'LONGONE SABINO Fraz. Fassinoro', '479-longone-sabino-fraz-fassinoro', 'LONGONE SABINO Fraz. Fassinoro, RI', 'RI', 'Lazio', 'Italy', 42.333126, 12.932503, ARRAY['#d5512d', '#d7d6cd'], 'https://bigbenchcommunityproject.org/uploads/public/2850_xxx-longone-sabino-frazione-fassinoro-ri-_2026091011593197091.png', 808, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (480, 'ANAGNI', '480-anagni', 'ANAGNI, FR', 'FR', 'Lazio', 'Italy', 41.768225, 13.175568, ARRAY['#b73c2f', '#e2e3de'], 'https://bigbenchcommunityproject.org/uploads/public/2851_3xx-anagni-fr-_2026091414073212242.png', 682, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (481, 'BARDINETO', '481-bardineto', 'BARDINETO, SV', 'SV', 'Liguria', 'Italy', 44.1948, 8.1393, ARRAY['#d9cb56', '#d9dad4'], 'https://bigbenchcommunityproject.org/uploads/public/2853_3xx-turania-ri-_2026092614002450567.png', 831, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (482, 'APIRO', '482-apiro', 'APIRO, MC', 'MC', 'Marche', 'Italy', 43.403959, 13.135099, ARRAY['#3c6ca2', '#dcddd5'], 'https://bigbenchcommunityproject.org/uploads/public/2855_xxx-apiro-mc-a_2026100611574513804.png', 819, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (483, 'GRONDONA', '483-grondona', 'GRONDONA, AL', 'AL', 'Piedmont', 'Italy', 44.699835367, 8.965466022, ARRAY['#91302a', '#878892'], 'https://bigbenchcommunityproject.org/uploads/public/2856_3xx-grondona-al-_2026100812392068524.png', 733, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (484, 'PAVULLO NEL FRIGNANO', '484-pavullo-nel-frignano', 'PAVULLO NEL FRIGNANO, MO', 'MO', 'Emilia-Romagna', 'Italy', 44.32175, 10.778528, ARRAY['#6986a0', '#68859e'], 'https://bigbenchcommunityproject.org/uploads/public/2860_pavullo-nel-frignano-mo-_2026111914105668638.png', 799, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (485, 'CANTIANO Fonte Luca', '485-cantiano-fonte-luca', 'CANTIANO Fonte Luca, PU', 'PU', 'Marche', 'Italy', 43.465477, 12.662417, ARRAY['#4a3e35', '#542429'], 'https://bigbenchcommunityproject.org/uploads/public/2862_cantiano-fonte-luca-a_2026120807560488248.png', 812, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (486, 'SARNANO', '486-sarnano', 'SARNANO, MC', 'MC', 'Marche', 'Italy', 43.008228, 13.281347, ARRAY['#276236', '#b1d3ac'], 'https://bigbenchcommunityproject.org/uploads/public/2863_sarnano-mc-a_2026120808072432195.png', 833, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true),
  (487, 'ALLUMIERE', '487-allumiere', 'ALLUMIERE, RM', 'RM', 'Lazio', 'Italy', 42.112567, 11.935696, ARRAY['#455f80'], 'https://bigbenchcommunityproject.org/uploads/public/2864_xxx-allumiere-rm-_2026120812272619321.png', 817, 'https://bigbenchcommunityproject.org/it/le-panchine-giganti', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.bench_colors (bench_id, color_name, color_hex, sort_order)
VALUES
  (444, 'gray', '#7a6197', 0),
  (465, 'gray', '#9b7f55', 0),
  (465, 'brown', '#4b553f', 1),
  (466, 'orange', '#d07d3d', 0),
  (466, 'gray', '#3c7d85', 1),
  (467, 'brown', '#896535', 0),
  (468, 'pink', '#dedfd6', 0),
  (469, 'green', '#355939', 0),
  (469, 'pink', '#d9d9d4', 1),
  (470, 'orange', '#d9cb53', 0),
  (471, 'gray', '#968cb4', 0),
  (472, 'orange', '#bba336', 0),
  (472, 'green', '#376940', 1),
  (473, 'gray', '#788780', 0),
  (473, 'pink', '#d9dad5', 1),
  (474, 'brown', '#8b2e2b', 0),
  (474, 'orange', '#c6a136', 1),
  (475, 'gray', '#4374a4', 0),
  (476, 'gray', '#3769a1', 0),
  (477, 'brown', '#5c2338', 0),
  (478, 'purple', '#303070', 0),
  (478, 'yellow', '#e5e54c', 1),
  (479, 'brown', '#d5512d', 0),
  (479, 'pink', '#d7d6cd', 1),
  (480, 'brown', '#b73c2f', 0),
  (480, 'pink', '#e2e3de', 1),
  (481, 'orange', '#d9cb56', 0),
  (481, 'pink', '#d9dad4', 1),
  (482, 'gray', '#3c6ca2', 0),
  (482, 'pink', '#dcddd5', 1),
  (483, 'brown', '#91302a', 0),
  (483, 'gray', '#878892', 1),
  (484, 'gray', '#6986a0', 0),
  (485, 'brown', '#4a3e35', 0),
  (486, 'green', '#276236', 0),
  (486, 'pink', '#b1d3ac', 1),
  (487, 'gray', '#455f80', 0)
ON CONFLICT DO NOTHING;

-- 2. Names: two imported with raw HTML entities, one changed at the source.
UPDATE public.benches SET name = 'FUNÄSDALEN', slug = '193-funasdalen', location = 'FUNÄSDALEN', updated_at = now() WHERE id = 193;
UPDATE public.benches SET name = 'CHÂTILLON', slug = '440-chatillon', location = 'CHÂTILLON, AO', updated_at = now() WHERE id = 440;
UPDATE public.benches SET name = 'CASTEL DI SANGRO Roccacinquemiglia', slug = '376-castel-di-sangro-roccacinquemiglia', location = 'CASTEL DI SANGRO Roccacinquemiglia, AQ', updated_at = now() WHERE id = 376;

-- 3. Under construction: drop the benches that are now official, add the new sites.
DELETE FROM public.bench_wip w
USING public.benches b
WHERE b.source_marker_id = w.source_marker_id
  AND b.id IN (444, 465, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486, 487);

INSERT INTO public.bench_wip (source_marker_id, name, slug, location, country, lat, lng, image_url, source_url)
VALUES
  (820, 'BARGE', 'wip-820-barge', 'BARGE', 'Italy', 44.715108, 7.35058, 'https://bigbenchcommunityproject.org/uploads/public/2765_under-construction.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (821, 'CLUSONE', 'wip-821-clusone', 'CLUSONE', 'Italy', 45.870028, 9.958417, 'https://bigbenchcommunityproject.org/uploads/public/2766_under-construction.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (822, 'TORTORA', 'wip-822-tortora', 'TORTORA', 'Italy', 39.94775, 15.883389, 'https://bigbenchcommunityproject.org/uploads/public/2767_under-construction.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (823, 'LAUCO', 'wip-823-lauco', 'LAUCO', 'Italy', 46.4464, 12.901, 'https://bigbenchcommunityproject.org/uploads/public/2838_under-construction_2026071013152207005.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (825, 'ZERBA', 'wip-825-zerba', 'ZERBA', 'Italy', 44.678124, 9.214659, 'https://bigbenchcommunityproject.org/uploads/public/2840_under-construction_2026071013385010516.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (826, 'IMOLA', 'wip-826-imola', 'IMOLA', 'Italy', 44.333472, 11.654722, 'https://bigbenchcommunityproject.org/uploads/public/2845_under-construction_2026081014050885266.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (827, 'LAPEDONA', 'wip-827-lapedona', 'LAPEDONA', 'Italy', 43.12064, 13.763387, 'https://bigbenchcommunityproject.org/uploads/public/2846_under-construction_2026081014054157770.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (828, 'CASTIGLIONE MESSER RAIMONDO', 'wip-828-castiglione-messer-raimondo', 'CASTIGLIONE MESSER RAIMONDO', 'Italy', 42.508044, 13.868431, 'https://bigbenchcommunityproject.org/uploads/public/2847_under-construction_2026081014063860858.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (829, 'VENTOTENE', 'wip-829-ventotene', 'VENTOTENE', 'Italy', 40.7948, 13.4298, 'https://bigbenchcommunityproject.org/uploads/public/2848_under-construction_2026081014091202838.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (834, 'MONTALTO UFFUGO', 'wip-834-montalto-uffugo', 'MONTALTO UFFUGO', 'Italy', 39.423194, 16.204583, 'https://bigbenchcommunityproject.org/uploads/public/2858_under-construction_2026101312295596087.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (835, 'FELTRE', 'wip-835-feltre', 'FELTRE', 'Italy', 45.9971067, 11.96353336, 'https://bigbenchcommunityproject.org/uploads/public/2859_under-construction_2026110914040569202.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti'),
  (836, 'ROCCHETTA DI VARA', 'wip-836-rocchetta-di-vara', 'ROCCHETTA DI VARA', 'Italy', 44.284291, 9.810102, 'https://bigbenchcommunityproject.org/uploads/public/2861_under-construction_2026112717015667987.png', 'https://bigbenchcommunityproject.org/it/le-panchine-giganti')
ON CONFLICT (source_marker_id) DO NOTHING;
