// Sample datasets from https://github.com/RodrigoGomesDev/tinysql (src/data, synthetic and deterministic). MIT License.

export const moviesCsv = String.raw`id,title,year,release_date,genre,director,country_code,runtime_min,budget_musd,streaming
1,The Iron Archive,2022,2022-10-07,Documentary,Jonas Weber,GB,117,52.3,false
2,"""Distant"" Garden",1989,1989-06-13,Comedy,Kemi Kowalski,KE,122,29.6,false
3,"A River, Silent",2019,2019-08-09,Documentary,Elena Petrov,IT,108,48.8,false
4,"""Last"" Engine",2015,2015-05-12,Sci-Fi,Bruno Dubois,CA,167,41.1,true
5,"A Signal, Electric",2011,2011-01-03,Drama,Elena Dubois,PT,130,59.6,false
6,Horizon of the Lost Sun,2018,2018-06-07,Horror,Camila Becker,ID,110,30.7,false
7,Summer of the Hidden Sun,2006,2006-03-14,Horror,Lucas Haddad,PT,110,22.7,false
8,Station of the Burning Sun,1998,1998-09-25,Drama,Mara Garcia,PT,96,16.2,false
9,"A River, Burning",1997,1997-11-16,Horror,Ines Eriksen,ZA,141,19.1,true
10,"A River, Hidden",1990,1990-11-13,Drama,Kemi Rossi,NG,156,26.5,false
11,Summer of the Electric Sun,2016,2016-07-03,Drama,Diego Haddad,KE,169,,false
12,Winters,2018,2018-01-28,Sci-Fi,Jonas Okafor,IR,98,193.1,false
13,"A Tide, Northern",1983,1983-11-20,Thriller,Ana Rossi,SE,129,12.2,false
14,Echo of the Hidden Sun,2000,2000-09-13,Comedy,Diego Tanaka,US,168,36.5,false
15,Harbors,2006,2006-12-19,Sci-Fi,Camila Becker,,116,,false
16,"""Burning"" River",2012,2012-05-11,Thriller,Elena Petrov,PL,154,26.7,false
17,"""Glass"" Coast",2015,2015-02-04,Comedy,Lucas Haddad,JP,156,40.5,true
18,"A Night, Crimson",2008,2008-07-15,Thriller,Bruno Dubois,NZ,89,15.7,false
19,"""Wild"" Harbor",1979,1979-05-22,Drama,Felipe Santos,NZ,95,4.7,false
20,The Velvet Frontier,2020,2020-11-15,Romance,Grace Nakamura,CA,165,5.3,true
21,Lanterns,1997,1997-02-26,Documentary,Diego Lima,IR,68,54.5,false
22,The Broken Winter,2007,2007-04-13,Drama,Ines Eriksen,BR,87,26.3,false
23,"A Winter, Northern",2020,2020-01-06,Comedy,Olga Garcia,PL,130,48.3,true
24,The Silent Mirror,1978,1978-06-13,Horror,Tomas Becker,CA,170,46.6,false
25,Coasts,2019,2019-10-26,Comedy,Bruno Dubois,JP,132,4.3,true
26,The Last Horizon,1995,1995-02-04,Romance,Bruno Dubois,EG,115,56.5,false
27,Silent Summer,2002,2002-04-17,Drama,Felipe Santos,CA,142,49.8,false
28,"A Kingdom, Last",1988,1988-07-23,Thriller,Tomas Rossi,PT,101,11.9,false
29,Orchard of the Golden Sun,1987,1987-08-07,Drama,Olga Garcia,DE,143,,false
30,Hollow Kingdom,2009,2009-05-04,Horror,Hiro Costa,TH,117,38.8,true
31,"A Night, Wild",2000,2000-12-11,Documentary,Grace Nakamura,IR,99,60.1,true
32,"A Echo, Burning",1987,1987-01-17,Comedy,Diego Lima,DE,161,57.6,false
33,"A Echo, Broken",2016,2016-03-22,Animation,Diego Lima,MX,76,12,true
34,"A Atlas, Golden",1996,1996-11-08,Romance,Lucas Haddad,ZA,168,49.1,false
35,Garden of the Iron Sun,2021,2021-04-13,Animation,Elena Petrov,BR,73,33.8,false
36,"""Glass"" Winter",2021,2021-01-17,Romance,Bruno Petrov,ID,107,42.7,false
37,Tides,2014,2014-08-16,Drama,Kemi Rossi,,97,,false
38,Broken Frontier,2000,2000-03-27,Horror,Mara Garcia,CA,110,36.1,true
39,Horizons,1990,1990-12-15,Sci-Fi,Jonas Okafor,CA,91,62.2,false
40,Northern Mirror,1988,1988-05-13,Drama,Grace Eriksen,AU,155,,true
41,Rivers,1997,1997-07-16,Documentary,Kemi Nakamura,,92,50.1,false
42,Wild Archive,1996,1996-09-12,Animation,Grace Eriksen,MX,109,3.9,false
43,Station of the Crimson Sun,1978,1978-09-13,Documentary,Kemi Ferreira,TH,106,55.7,false
44,"""Paper"" Echo",1984,1984-05-06,Documentary,Olga Garcia,IT,104,12.1,false
45,Broken Lantern,2025,2025-09-11,Documentary,Diego Haddad,IS,107,7.7,false
46,Atlass,1980,1980-11-14,Documentary,Diego Tanaka,DE,120,32.9,false
47,Distant Signal,2005,2005-12-12,Comedy,Grace Rossi,IR,119,39.7,false
48,Northern Archive,2016,2016-10-06,Documentary,Ines Kowalski,CL,85,26.5,true
49,"A Orchard, Glass",1982,1982-06-13,Romance,Ana Rossi,AU,148,36.1,false
50,Hidden Horizon,1997,1997-12-11,Documentary,Elena Dubois,ZA,85,21.6,false
51,"""Bright"" Winter",2017,2017-12-03,Drama,Kemi Rossi,IR,120,22.2,false
52,Night of the Last Sun,2006,2006-08-21,Horror,Bruno Petrov,IS,161,29.7,false
53,"A Lantern, Northern",2002,2002-08-17,Animation,Felipe Santos,EG,76,25.9,true
54,Quiet Winter,1982,1982-09-27,Thriller,Felipe Okafor,AU,88,14.7,false
55,"""Broken"" Atlas",2022,2022-09-11,Sci-Fi,Kemi Ferreira,TH,128,63.6,true
56,"A Orchard, Midnight",1981,1981-06-13,Thriller,Kemi Rossi,PT,99,,false
57,"A Archive, Paper",2016,2016-08-08,Comedy,Bruno Petrov,,130,31.6,false
58,Signal of the Bright Sun,1992,1992-03-07,Documentary,Camila Becker,TH,105,37.7,true
59,Coast of the Northern Sun,1997,1997-05-12,Drama,Elena Petrov,CA,106,18.1,false
60,The Lost Orchard,2006,2006-06-02,Documentary,Felipe Ferreira,FR,94,59.2,false
61,The Lost Garden,1986,1986-05-19,Thriller,Kemi Nakamura,IN,160,,false
62,The Paper Harbor,2011,2011-03-04,Drama,Jonas Weber,NG,107,50.2,false
63,The Hidden Signal,2006,2006-12-13,Romance,Felipe Santos,AR,103,57.9,false
64,"A Winter, Paper",2015,2015-11-02,Documentary,Jonas Okafor,US,119,53.2,false
65,Engines,1984,1984-05-06,Horror,Tomas Becker,ES,147,26.1,true
66,Coast of the Golden Sun,2007,2007-09-19,Comedy,Mara Garcia,,92,60.2,false
67,Golden Archive,2000,2000-10-18,Drama,Tomas Becker,MX,138,24.2,false
68,"A Tide, Velvet",2015,2015-12-03,Documentary,Camila Becker,TR,104,43.9,false
69,Nights,1999,1999-07-26,Thriller,Diego Tanaka,AU,102,20.3,false
70,The Crimson Engine,1993,1993-02-14,Thriller,Mara Ito,GB,104,31.5,false
71,Kingdoms,1996,1996-10-25,Horror,Lucas Haddad,TR,146,,true
72,The Northern Kingdom,2022,2022-07-09,Sci-Fi,Mara Almeida,BR,133,51.2,false
73,Golden Night,1981,1981-08-14,Drama,Bruno Petrov,DE,129,30,false
74,Archive of the Bright Sun,1990,1990-07-03,Sci-Fi,Jonas Okafor,KR,146,185.4,false
75,"A Horizon, Crimson",1986,1986-09-21,Comedy,Jonas Weber,KR,132,6.3,true
76,Orchard of the Wild Sun,1983,1983-02-25,Animation,Jonas Okafor,AR,74,17.8,false
77,Paper Mirror,2010,2010-07-10,Thriller,Tomas Becker,AU,154,51.8,false
78,Hollow Station,2012,2012-08-13,Documentary,Kemi Rossi,SE,125,51.2,false
79,Golden Kingdom,2021,2021-03-03,Documentary,Kemi Lima,FR,68,36.4,false
80,Glass Orchard,2025,2025-03-12,Thriller,Felipe Okafor,ZA,137,37,false
81,"""Velvet"" Harbor",2011,2011-09-09,Documentary,Ines Eriksen,CO,86,1.2,false
82,"A Station, Electric",1990,1990-09-12,Documentary,Jonas Okafor,DE,104,45.7,false
83,Garden of the Bright Sun,1988,1988-03-27,Sci-Fi,Jonas Weber,GB,126,,false
84,Hollow Summer,2025,2025-10-01,Horror,Grace Rossi,TH,145,33.3,false
85,The Paper Lantern,1990,1990-03-14,Animation,Grace Eriksen,ID,106,9.1,false
86,Harbor of the Hidden Sun,1989,1989-12-27,Animation,Bruno Petrov,IS,84,39.1,false
87,"""Lost"" Harbor",2007,2007-05-10,Documentary,Ines Eriksen,PT,73,36.8,true
88,Golden Tide,2004,2004-08-10,Documentary,Hiro Becker,SE,68,36.1,false
89,Harbor of the Lost Sun,1987,1987-10-07,Thriller,Tomas Rossi,BR,137,27.6,false
90,Station of the Broken Sun,2017,2017-02-21,Comedy,Tomas Rossi,CL,122,51.6,true
91,Mirror of the Iron Sun,1992,1992-07-04,Horror,Mara Ito,GB,113,3.9,true
92,Summers,2012,2012-06-21,Romance,Camila Ito,PL,149,18.7,false
93,The Midnight Winter,1989,1989-12-26,Comedy,Olga Garcia,GB,91,12.4,false
94,Midnight Winter,2007,2007-06-11,Animation,Felipe Santos,ID,83,39.8,false
95,Archive of the Hidden Sun,1998,1998-08-18,Horror,Felipe Okafor,IS,126,32.3,false
96,The Hollow Orchard,2009,2009-07-18,Horror,Felipe Ferreira,MX,127,15.1,false
97,"A Atlas, Crimson",2018,2018-10-14,Documentary,Felipe Santos,AR,88,45.6,false
98,Atlas of the Distant Sun,1991,1991-10-05,Romance,Camila Ito,ID,86,20.2,false
99,"A River, Golden",2006,2006-08-14,Horror,Hiro Costa,IR,112,6.2,false
100,Lost Lantern,1985,1985-11-15,Sci-Fi,Diego Haddad,CO,166,184.1,true
101,Winter of the Bright Sun,2014,2014-11-11,Romance,Bruno Petrov,US,121,7.7,false
102,Silent Signal,2010,2010-12-27,Drama,Elena Dubois,MX,152,27.3,false
103,The Bright Night,2000,2000-05-02,Sci-Fi,Ines Eriksen,NG,153,156.6,true
104,"A Orchard, Last",2019,2019-01-23,Drama,Felipe Santos,ES,104,56.6,true
105,"A Engine, Paper",2022,2022-03-08,Drama,Tomas Becker,CN,162,,false
106,River of the Hollow Sun,1983,1983-01-25,Drama,Tomas Rossi,DE,158,,true
107,"A Garden, Glass",2019,2019-11-25,Horror,Felipe Santos,TR,136,40.3,false
108,The Hidden Archive,1997,1997-10-15,Drama,Kemi Kowalski,US,138,60.4,false
109,"A Archive, Wild",2020,2020-02-05,Drama,Diego Tanaka,ID,85,54.3,false
110,"""Crimson"" Echo",2003,2003-04-22,Animation,Jonas Okafor,TR,83,50.2,false
111,Electric Engine,1996,1996-04-26,Romance,Diego Tanaka,DE,124,57.8,false
112,"""Crimson"" Archive",2003,2003-03-06,Animation,Felipe Santos,ES,104,55.8,false
113,"A River, Hollow",1981,1981-12-15,Sci-Fi,Mara Garcia,ES,142,177.4,false
114,Northern Winter,1996,1996-05-27,Animation,Olga Garcia,NZ,82,7.6,true
115,"A Coast, Quiet",2016,2016-07-05,Romance,Jonas Okafor,BR,110,,false
116,Lost Garden,1983,1983-09-16,Horror,Grace Nakamura,ES,164,8.5,false
117,The Northern Station,2017,2017-03-03,Sci-Fi,Grace Eriksen,IN,126,,false
118,The Silent Orchard,2013,2013-08-26,Thriller,Diego Haddad,BR,167,33.8,true
119,Signals,2010,2010-04-25,Drama,Mara Garcia,KE,143,56,false
120,Hidden Tide,2010,2010-03-19,Animation,Camila Becker,ID,88,54.3,false
121,"""Last"" Station",1987,1987-08-18,Horror,Ana Rossi,ID,134,28.3,false
122,Broken Archive,2005,2005-08-08,Animation,Tomas Rossi,DE,101,36.9,false
123,Frontier of the Wild Sun,1986,1986-03-18,Comedy,Kemi Nakamura,ES,131,51.9,true
124,"A Night, Golden",2010,2010-12-20,Thriller,Jonas Okafor,TR,145,44.4,false
125,Signal of the Iron Sun,1995,1995-10-11,Thriller,Mara Garcia,PL,90,29.9,false
126,"A Coast, Distant",2013,2013-11-20,Thriller,Grace Rossi,ES,154,50.7,false
127,The Iron Frontier,2024,2024-07-25,Comedy,Diego Lima,CO,94,27.4,false
128,Kingdom of the Silent Sun,2008,2008-10-17,Horror,Hiro Costa,IR,123,57.8,false
129,The Burning Tide,2009,2009-09-10,Romance,Diego Haddad,EG,115,44.9,false
130,Night of the Distant Sun,2010,2010-06-07,Animation,Jonas Okafor,TH,72,49,true
131,"""Hidden"" Signal",1990,1990-08-05,Horror,Elena Petrov,AR,109,53,false
132,Frontier of the Northern Sun,2006,2006-01-01,Sci-Fi,Tomas Becker,BR,149,196.3,false
133,"""Burning"" Atlas",2018,2018-12-16,Documentary,Grace Nakamura,PL,97,46.1,false
134,Mirrors,1987,1987-10-25,Horror,Tomas Rossi,FR,167,34.6,false
135,Quiet Atlas,1991,1991-02-20,Thriller,Tomas Rossi,,140,18.3,true
136,Iron Coast,1993,1993-11-22,Drama,Bruno Dubois,US,163,40.1,false
137,The Electric Lantern,2024,2024-07-24,Romance,Camila Ito,DE,167,39.1,false
138,The Burning Archive,2001,2001-02-27,Horror,Ines Eriksen,TR,113,24.6,false
139,Orchard of the Velvet Sun,1987,1987-12-11,Sci-Fi,Diego Lima,NG,86,160,false
140,Echos,2013,2013-02-13,Romance,Felipe Okafor,IT,148,42.4,true
141,The Electric Summer,2024,2024-05-02,Documentary,Diego Tanaka,GB,106,12.7,false
142,Burning Kingdom,2006,2006-04-12,Thriller,Grace Rossi,DE,164,32.6,false
143,Archive of the Glass Sun,1991,1991-09-11,Documentary,Ines Eriksen,EG,72,54.1,false
144,"""Iron"" River",1994,1994-06-04,Comedy,Felipe Ferreira,GB,149,29.7,true
145,Paper Tide,2018,2018-05-12,Animation,Camila Becker,MX,108,22.8,false
146,"""Lost"" Lantern",1994,1994-09-17,Drama,Kemi Lima,ID,171,,false
147,"A Engine, Burning",2010,2010-03-05,Romance,Kemi Nakamura,AU,84,,false
148,"""Golden"" Garden",2025,2025-01-01,Horror,Bruno Dubois,IT,157,56.9,false
149,Midnight Lantern,1983,1983-07-04,Thriller,Ines Eriksen,PT,100,35.6,false
150,"A Winter, Distant",1998,1998-01-14,Horror,Felipe Ferreira,ZA,136,58.8,false
151,Burning Tide,1978,1978-05-13,Comedy,Grace Rossi,,146,21.9,false
152,The Lost Atlas,2016,2016-09-08,Animation,Kemi Lima,IN,100,45.8,true
153,Garden of the Velvet Sun,1987,1987-11-09,Animation,Bruno Dubois,DE,84,3.8,false
154,Last Kingdom,2012,2012-10-24,Horror,Bruno Petrov,US,86,5.3,false
155,Stations,2024,2024-06-05,Romance,Grace Nakamura,BR,100,46.1,true
156,Silent Winter,1984,1984-06-12,Horror,Grace Rossi,DE,151,,false
157,The Silent Summer,1981,1981-06-07,Romance,Felipe Okafor,PT,93,37.9,true
158,The Glass Frontier,2025,2025-11-27,Romance,Hiro Becker,US,119,,false
159,Coast of the Midnight Sun,1987,1987-07-16,Horror,Kemi Ferreira,KR,159,48.9,true
160,Atlas of the Broken Sun,1981,1981-12-14,Sci-Fi,Camila Becker,SE,85,41.1,false
`;
export const ratingsCsv = String.raw`movie_id,user_id,score,rated_at
1,43,3.5,2023-06-27
1,40,2,2024-01-25
1,47,3.5,2023-01-24
1,9,3,2024-08-28
2,38,2,2016-11-26
2,48,1.5,2016-10-17
2,5,2,2017-04-12
2,26,2,2016-03-27
3,16,3,2020-10-19
3,35,5,2021-03-28
3,22,4.5,2021-06-09
3,4,4,2020-02-27
3,28,4,2019-12-10
4,27,3.5,2015-05-02
5,33,3,2015-06-06
5,22,3,2017-08-28
5,18,4,2015-05-04
5,45,2.5,2015-01-14
5,54,4,2016-09-21
6,37,2,2018-12-12
6,19,2,2020-12-09
6,5,3.5,2019-04-07
6,49,2,2020-03-19
7,4,4.5,2016-08-25
8,42,3.5,2017-04-22
8,26,5,2017-12-03
8,5,3.5,2017-03-09
8,12,5,2017-05-26
8,40,5,2017-06-27
8,11,4,2017-07-03
9,10,5,2017-04-20
9,41,5,2017-05-14
9,24,3.5,2016-08-23
10,25,3,2017-12-04
11,2,5,2017-03-10
11,52,4.5,2016-12-10
11,15,3.5,2018-11-22
11,60,5,2016-02-25
11,16,4.5,2016-10-25
12,13,4,2019-09-22
13,55,3.5,2015-07-03
13,32,2,2016-05-22
13,45,3,2015-05-14
13,25,3,2015-07-08
13,49,2,2017-01-05
14,33,2.5,2017-01-01
14,22,2,2015-03-08
14,57,2,2017-01-15
15,51,4.5,2017-10-20
16,2,4.5,2015-12-16
17,19,4,2017-06-13
17,28,4,2016-10-02
17,50,5,2017-12-22
17,18,3.5,2017-03-03
17,35,4.5,2017-07-03
18,43,4,2015-04-06
18,5,3.5,2017-03-12
19,38,3,2015-05-14
19,36,2.5,2016-06-21
19,8,2.5,2017-09-20
19,37,2,2016-12-28
19,43,1,2015-01-17
21,20,2.5,2017-01-27
21,23,2,2017-03-24
21,19,3,2017-07-20
21,49,3,2016-09-07
21,36,3.5,2015-08-18
22,53,4,2016-11-27
22,14,5,2017-03-04
22,24,4,2017-10-02
22,21,3.5,2016-06-26
22,46,4,2017-03-22
23,41,3.5,2020-09-22
23,35,3,2020-05-16
23,9,4,2021-09-03
24,42,4.5,2015-06-23
24,1,5,2017-09-28
24,32,4.5,2015-03-18
24,54,4.5,2016-01-14
24,21,4.5,2017-07-10
26,8,3.5,2017-03-18
26,46,5,2017-05-25
27,12,3.5,2017-01-14
28,54,2,2016-05-01
28,36,2.5,2017-04-26
28,21,2.5,2015-05-18
28,12,3.5,2017-12-24
28,27,2.5,2016-12-15
29,52,4,2017-03-10
29,31,4,2015-05-09
29,59,4.5,2015-02-11
29,12,4,2016-12-20
29,17,3,2017-04-10
29,2,3,2016-11-28
30,16,4,2015-12-05
32,33,2,2015-12-23
32,10,3,2016-07-14
32,26,2.5,2017-04-18
32,6,3,2017-11-15
33,15,2,2018-06-08
33,16,1.5,2016-04-01
33,50,3,2018-01-14
33,56,2.5,2016-01-03
34,50,2,2016-12-28
34,53,3,2016-08-26
35,35,2,2021-09-02
35,55,2,2023-01-15
36,37,4,2022-09-11
36,1,3,2023-06-02
36,30,4.5,2023-10-17
36,50,4,2023-05-14
37,18,2.5,2015-09-02
38,11,4.5,2017-09-25
38,44,4,2015-07-16
38,38,4.5,2017-03-07
38,5,3.5,2015-01-08
38,23,5,2015-04-13
39,40,3.5,2017-06-02
39,11,2,2017-03-22
39,44,2,2017-09-25
39,60,2.5,2016-01-14
39,49,3,2015-09-08
39,24,2.5,2015-09-04
40,12,3,2015-05-24
41,60,2.5,2015-01-17
42,18,3.5,2016-10-15
42,3,3,2017-01-07
44,26,4.5,2017-02-10
44,18,3.5,2017-12-03
45,11,3,2026-05-25
45,38,2.5,2026-11-09
45,19,3,2026-02-09
45,6,2,2026-01-15
45,10,3,2026-01-02
45,58,1.5,2025-01-01
46,24,4,2016-02-16
46,52,3,2017-06-15
46,20,3,2015-05-22
47,39,3.5,2015-06-19
47,41,4.5,2017-10-02
47,30,3,2015-11-16
48,42,2,2016-04-18
49,36,4,2017-06-07
49,17,4,2015-09-09
49,59,4.5,2017-03-22
50,31,2.5,2015-06-06
50,40,1.5,2015-11-03
51,36,3.5,2018-01-22
51,21,3,2019-12-11
51,14,4.5,2017-10-25
51,33,4.5,2017-12-01
51,39,3,2019-02-27
51,35,4,2019-01-14
52,10,3.5,2015-09-14
52,58,3.5,2016-03-24
53,60,4.5,2016-05-24
54,24,3.5,2015-01-05
54,11,4.5,2015-07-04
54,9,5,2015-04-21
54,23,4.5,2017-10-25
54,25,4.5,2016-08-21
55,18,2.5,2023-10-06
55,3,3,2022-03-15
56,5,4,2016-04-12
56,46,4,2016-02-12
56,27,4,2015-09-12
57,33,2,2018-09-02
57,24,3,2016-01-23
57,28,2.5,2018-09-21
57,30,3,2018-11-27
57,13,3,2016-08-05
57,15,3.5,2018-09-06
58,29,3.5,2016-08-17
59,49,2.5,2015-05-12
59,44,4,2016-11-23
59,33,3.5,2016-07-15
59,28,3.5,2017-09-03
59,10,2.5,2015-06-27
60,24,4,2016-09-15
60,11,4.5,2015-10-19
60,48,4,2015-02-21
60,41,4,2015-11-26
60,53,4.5,2017-06-28
60,21,4.5,2016-01-07
61,45,3,2017-08-21
61,29,2.5,2015-05-22
61,21,2,2015-03-02
61,23,3,2015-01-07
61,53,2.5,2017-07-11
62,52,3,2015-01-26
62,47,2,2016-11-24
63,40,4,2015-02-22
63,19,4,2015-03-05
63,23,5,2017-10-05
63,16,4,2016-05-27
63,54,4,2015-03-12
63,6,4,2017-03-13
64,46,4.5,2015-03-20
64,24,4,2017-05-03
64,21,5,2015-11-07
64,38,5,2016-11-02
64,57,4.5,2017-12-09
65,45,3,2017-09-02
65,41,2,2015-09-25
66,10,4,2016-10-05
66,59,3.5,2016-04-10
66,44,4,2017-01-15
66,37,5,2017-10-06
66,47,5,2015-03-14
66,5,4,2016-05-12
67,38,3,2016-10-06
67,60,3.5,2016-04-21
68,42,4,2017-05-04
68,55,2.5,2016-01-23
68,40,3,2015-10-10
68,41,2.5,2015-09-07
68,24,3,2016-08-26
69,25,4,2016-09-27
70,49,4,2015-01-26
70,10,4,2016-03-20
71,25,4.5,2016-03-14
71,60,2.5,2016-11-03
71,4,3.5,2015-09-08
71,27,4,2015-04-07
71,13,4,2016-01-04
73,21,3.5,2016-08-26
73,52,4,2017-04-03
73,7,3.5,2017-01-02
73,35,5,2016-12-19
73,58,5,2017-11-12
73,38,5,2015-06-27
74,21,3.5,2017-08-05
74,40,5,2016-08-14
74,30,5,2015-11-03
74,10,4,2015-01-12
74,7,5,2017-01-19
74,31,5,2017-07-27
75,21,4,2017-04-14
75,27,4,2016-03-05
76,15,3,2017-12-07
77,19,4.5,2016-01-16
77,22,4,2017-12-09
77,12,4.5,2016-03-23
78,14,2.5,2015-07-01
78,1,2.5,2016-04-16
79,59,4,2022-06-11
79,58,3,2023-01-16
82,2,4,2015-06-26
83,11,4.5,2017-07-21
83,35,4.5,2017-02-20
83,20,3.5,2016-07-04
84,34,2,2025-04-05
84,36,1,2025-12-04
84,17,2.5,2025-07-06
85,26,3,2015-06-04
86,25,5,2017-05-24
87,24,2,2015-12-20
87,54,1,2017-03-08
88,33,2,2016-05-23
88,32,2.5,2015-12-23
88,42,2.5,2017-05-06
89,14,3.5,2016-02-02
90,33,2.5,2017-03-01
90,37,1.5,2017-11-24
90,18,2,2019-08-02
90,12,2,2019-06-27
90,58,2,2017-09-05
91,22,2.5,2015-01-17
91,6,2.5,2016-02-13
92,46,1.5,2017-09-27
92,57,1.5,2015-02-18
92,35,2.5,2017-02-03
92,13,3,2015-09-18
92,32,2.5,2017-01-23
93,12,2,2017-06-18
93,25,2,2015-04-25
93,45,2,2016-07-17
93,57,3.5,2016-06-03
94,56,5,2016-06-13
94,43,4,2017-03-21
95,42,2.5,2017-02-02
95,18,1.5,2015-09-19
95,57,2,2017-04-12
95,14,2,2016-02-09
95,25,3,2016-10-10
95,6,1.5,2015-12-20
96,23,3.5,2017-09-24
96,35,3.5,2017-01-21
97,58,3.5,2018-07-22
97,26,2.5,2019-05-10
98,38,2.5,2015-03-13
99,10,4,2017-09-11
100,39,3.5,2017-12-03
101,18,4,2017-10-02
101,46,3,2016-05-09
102,1,1.5,2015-11-06
102,57,2,2016-12-07
102,47,2,2017-06-03
103,56,4,2015-11-17
103,53,3.5,2017-08-17
103,34,2.5,2016-06-16
103,41,3,2016-09-11
103,13,3.5,2015-12-25
103,5,3,2017-05-11
105,40,3,2023-02-06
105,18,2.5,2024-06-20
106,15,4,2016-02-14
106,16,4,2015-07-11
106,47,3.5,2017-12-27
106,7,2.5,2016-11-24
107,1,3.5,2020-12-04
108,27,2.5,2015-08-24
108,22,3,2015-06-07
108,18,1.5,2017-11-22
109,5,4,2021-05-15
109,49,4,2020-07-22
109,16,2.5,2020-11-24
109,17,4,2021-03-26
109,25,3,2021-02-28
109,54,3,2022-10-23
110,56,5,2015-12-22
111,57,4.5,2016-06-27
112,4,3,2015-11-16
112,6,3.5,2017-06-21
112,15,4,2016-01-07
112,3,4,2017-04-08
112,54,2,2017-01-03
113,34,2.5,2017-10-17
113,60,3,2015-03-27
113,51,3.5,2017-07-23
113,54,3,2016-08-10
114,22,3.5,2016-12-06
115,30,2.5,2016-10-09
115,27,1.5,2017-03-21
115,18,2.5,2017-02-09
115,24,1.5,2018-03-26
115,34,3,2017-11-14
118,55,4.5,2017-02-10
118,35,4,2017-02-06
118,6,4,2017-07-04
120,31,4.5,2016-05-03
120,38,4.5,2015-01-05
120,52,5,2016-10-05
120,6,5,2017-01-11
120,25,4,2015-01-13
121,25,3.5,2016-04-21
121,8,4,2016-08-20
121,4,4.5,2015-04-18
122,46,4.5,2016-10-10
122,49,4,2015-08-12
122,56,4.5,2016-08-12
122,32,4,2017-06-10
122,27,4.5,2016-07-21
123,13,3,2017-05-13
123,52,4,2015-07-25
123,9,4,2017-10-09
124,24,3.5,2015-09-04
124,12,3.5,2015-06-04
124,15,3.5,2016-05-13
124,8,4.5,2017-08-18
124,45,4,2015-08-18
125,32,3,2015-08-26
125,10,3.5,2015-06-23
125,14,2.5,2016-05-02
125,22,2,2017-04-20
125,19,3,2017-01-01
126,12,5,2015-12-06
126,35,3,2017-02-02
126,14,5,2017-07-25
126,38,4.5,2016-05-20
126,50,4,2015-09-27
126,11,3,2015-08-17
127,14,3.5,2026-08-12
127,4,2.5,2025-09-15
127,10,3,2024-07-26
127,33,3,2026-06-12
128,18,3.5,2016-09-19
128,12,2.5,2017-02-19
128,37,4,2017-04-15
128,58,2.5,2017-02-28
129,20,2,2015-02-09
129,7,2,2017-07-17
129,13,2.5,2015-05-27
130,43,2.5,2017-12-18
130,6,3,2015-01-28
130,18,2.5,2016-08-08
130,13,3,2016-03-17
130,57,3.5,2016-03-18
131,9,5,2015-09-19
131,25,5,2016-05-01
131,34,4,2017-11-20
131,43,4,2016-08-22
131,52,4,2016-04-06
132,37,2.5,2015-12-24
132,43,1.5,2016-07-25
132,42,2.5,2016-08-12
132,58,1.5,2016-04-17
132,15,2,2017-03-20
133,18,5,2019-01-26
133,2,3.5,2019-04-02
133,5,3.5,2019-06-06
133,31,4,2020-12-15
134,47,3.5,2016-06-22
134,19,3,2015-12-09
135,6,3.5,2016-07-22
135,18,4,2017-03-03
135,27,2.5,2017-10-25
135,40,3,2017-08-09
135,35,2.5,2016-02-07
137,39,2.5,2026-08-25
137,37,3.5,2025-01-27
137,11,3.5,2026-01-09
137,45,3,2025-03-14
137,50,3,2026-02-22
137,13,3.5,2025-11-04
138,42,3,2017-12-04
138,44,2,2017-07-11
138,6,3,2017-01-18
138,13,3,2015-08-10
138,25,3,2015-07-16
138,23,3.5,2016-04-14
139,30,3.5,2017-10-01
139,6,2.5,2016-01-03
139,36,4,2017-04-27
140,56,3.5,2017-09-22
140,8,2,2015-01-23
140,57,2,2016-02-13
140,49,2.5,2015-04-26
141,36,3.5,2025-07-09
141,3,1.5,2024-11-26
141,6,2,2025-11-18
141,58,2,2026-12-12
142,12,2,2016-02-15
142,17,2.5,2015-08-24
143,31,2,2017-04-24
143,26,2,2015-03-06
143,56,1.5,2015-12-17
144,15,2.5,2017-02-26
145,25,5,2019-03-25
145,1,4.5,2019-04-21
145,47,4,2019-05-08
146,31,2.5,2015-01-05
146,13,3,2017-09-02
146,9,2,2017-03-12
146,26,2,2015-12-13
146,36,2,2015-05-21
146,25,3,2015-08-28
147,39,4,2015-05-09
148,2,3.5,2026-07-17
148,52,3.5,2026-04-02
148,58,4,2025-01-25
148,35,5,2025-12-15
148,16,4,2026-11-24
148,15,4,2025-10-20
150,45,3.5,2015-07-14
150,60,4,2016-07-04
150,24,3.5,2015-01-05
150,28,3.5,2015-05-27
152,9,2.5,2018-03-24
152,49,2.5,2017-10-08
152,7,3,2017-04-25
152,44,2.5,2018-02-05
152,37,3.5,2016-11-06
153,57,4.5,2017-12-07
153,13,4,2016-09-02
153,47,4,2016-05-18
153,5,4.5,2017-09-01
154,36,3.5,2017-04-06
154,58,4,2017-09-08
154,6,5,2016-11-01
155,57,2.5,2025-10-25
156,4,3.5,2017-11-12
156,58,4,2017-08-10
157,60,3,2016-06-16
157,2,3.5,2015-12-22
157,40,3.5,2015-02-19
157,5,3.5,2017-04-25
158,60,3.5,2026-11-05
158,33,2,2026-08-26
159,1,3.5,2015-01-26
159,9,3,2017-02-05
159,49,3,2017-08-23
159,32,4,2017-03-23
159,12,3,2016-04-24
159,33,2.5,2017-12-12
160,39,2.5,2015-12-05
160,49,2.5,2017-12-06
160,10,3,2015-02-15
160,17,3,2016-09-16
160,15,3,2017-01-14
`;
export const countriesCsv = String.raw`code,name,continent,population_millions
BR,Brazil,South America,216.4
AR,Argentina,South America,46.7
CL,Chile,South America,19.6
CO,Colombia,South America,52.1
MX,Mexico,North America,128.5
US,United States,North America,334.9
CA,Canada,North America,40.1
GB,United Kingdom,Europe,68.3
FR,France,Europe,68.2
DE,Germany,Europe,84.5
ES,Spain,Europe,48.3
IT,Italy,Europe,58.9
PT,Portugal,Europe,10.5
SE,Sweden,Europe,10.6
PL,Poland,Europe,36.7
NG,Nigeria,Africa,223.8
ZA,South Africa,Africa,60.4
EG,Egypt,Africa,112.7
KE,Kenya,Africa,55.1
IN,India,Asia,1428.6
JP,Japan,Asia,123.3
KR,South Korea,Asia,51.7
CN,China,Asia,1409.7
TH,Thailand,Asia,71.8
ID,Indonesia,Asia,277.5
IR,Iran,Asia,89.2
TR,Turkey,Asia,85.3
AU,Australia,Oceania,26.6
NZ,New Zealand,Oceania,5.2
IS,Iceland,Europe,
`;
