ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([366373.730157, 3742179.701544, 373224.293025, 3747951.397520]);
var wms_layers = [];

var lyr_la5geolocated_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'la5-geolocated<br />\
    <img src="styles/legend/la5geolocated_0_0.png" /> -150.0<br />\
    <img src="styles/legend/la5geolocated_0_1.png" /> -149.4<br />\
    <img src="styles/legend/la5geolocated_0_2.png" /> -148.8<br />\
    <img src="styles/legend/la5geolocated_0_3.png" /> -148.2<br />\
    <img src="styles/legend/la5geolocated_0_4.png" /> -147.6<br />\
    <img src="styles/legend/la5geolocated_0_5.png" /> -147.1<br />\
    <img src="styles/legend/la5geolocated_0_6.png" /> -146.5<br />\
    <img src="styles/legend/la5geolocated_0_7.png" /> -145.9<br />\
    <img src="styles/legend/la5geolocated_0_8.png" /> -145.3<br />\
    <img src="styles/legend/la5geolocated_0_9.png" /> -144.7<br />\
    <img src="styles/legend/la5geolocated_0_10.png" /> -144.1<br />\
    <img src="styles/legend/la5geolocated_0_11.png" /> -143.5<br />\
    <img src="styles/legend/la5geolocated_0_12.png" /> -142.9<br />\
    <img src="styles/legend/la5geolocated_0_13.png" /> -142.3<br />\
    <img src="styles/legend/la5geolocated_0_14.png" /> -141.7<br />\
    <img src="styles/legend/la5geolocated_0_15.png" /> -141.2<br />\
    <img src="styles/legend/la5geolocated_0_16.png" /> -140.6<br />\
    <img src="styles/legend/la5geolocated_0_17.png" /> -140.0<br />\
    <img src="styles/legend/la5geolocated_0_18.png" /> -139.4<br />\
    <img src="styles/legend/la5geolocated_0_19.png" /> -138.8<br />\
    <img src="styles/legend/la5geolocated_0_20.png" /> -138.2<br />\
    <img src="styles/legend/la5geolocated_0_21.png" /> -137.6<br />\
    <img src="styles/legend/la5geolocated_0_22.png" /> -137.0<br />\
    <img src="styles/legend/la5geolocated_0_23.png" /> -136.4<br />\
    <img src="styles/legend/la5geolocated_0_24.png" /> -135.8<br />\
    <img src="styles/legend/la5geolocated_0_25.png" /> -135.3<br />\
    <img src="styles/legend/la5geolocated_0_26.png" /> -134.7<br />\
    <img src="styles/legend/la5geolocated_0_27.png" /> -134.1<br />\
    <img src="styles/legend/la5geolocated_0_28.png" /> -133.5<br />\
    <img src="styles/legend/la5geolocated_0_29.png" /> -132.9<br />\
    <img src="styles/legend/la5geolocated_0_30.png" /> -132.3<br />\
    <img src="styles/legend/la5geolocated_0_31.png" /> -131.7<br />\
    <img src="styles/legend/la5geolocated_0_32.png" /> -131.1<br />\
    <img src="styles/legend/la5geolocated_0_33.png" /> -130.5<br />\
    <img src="styles/legend/la5geolocated_0_34.png" /> -129.9<br />\
    <img src="styles/legend/la5geolocated_0_35.png" /> -129.4<br />\
    <img src="styles/legend/la5geolocated_0_36.png" /> -128.8<br />\
    <img src="styles/legend/la5geolocated_0_37.png" /> -128.2<br />\
    <img src="styles/legend/la5geolocated_0_38.png" /> -127.6<br />\
    <img src="styles/legend/la5geolocated_0_39.png" /> -127.0<br />\
    <img src="styles/legend/la5geolocated_0_40.png" /> -126.4<br />\
    <img src="styles/legend/la5geolocated_0_41.png" /> -125.8<br />\
    <img src="styles/legend/la5geolocated_0_42.png" /> -125.2<br />\
    <img src="styles/legend/la5geolocated_0_43.png" /> -124.6<br />\
    <img src="styles/legend/la5geolocated_0_44.png" /> -124.0<br />\
    <img src="styles/legend/la5geolocated_0_45.png" /> -123.5<br />\
    <img src="styles/legend/la5geolocated_0_46.png" /> -122.9<br />\
    <img src="styles/legend/la5geolocated_0_47.png" /> -122.3<br />\
    <img src="styles/legend/la5geolocated_0_48.png" /> -121.7<br />\
    <img src="styles/legend/la5geolocated_0_49.png" /> -121.1<br />\
    <img src="styles/legend/la5geolocated_0_50.png" /> -120.5<br />\
    <img src="styles/legend/la5geolocated_0_51.png" /> -119.9<br />\
    <img src="styles/legend/la5geolocated_0_52.png" /> -119.3<br />\
    <img src="styles/legend/la5geolocated_0_53.png" /> -118.7<br />\
    <img src="styles/legend/la5geolocated_0_54.png" /> -118.1<br />\
    <img src="styles/legend/la5geolocated_0_55.png" /> -117.6<br />\
    <img src="styles/legend/la5geolocated_0_56.png" /> -117.0<br />\
    <img src="styles/legend/la5geolocated_0_57.png" /> -116.4<br />\
    <img src="styles/legend/la5geolocated_0_58.png" /> -115.8<br />\
    <img src="styles/legend/la5geolocated_0_59.png" /> -115.2<br />\
    <img src="styles/legend/la5geolocated_0_60.png" /> -114.6<br />\
    <img src="styles/legend/la5geolocated_0_61.png" /> -114.0<br />\
    <img src="styles/legend/la5geolocated_0_62.png" /> -113.4<br />\
    <img src="styles/legend/la5geolocated_0_63.png" /> -112.8<br />\
    <img src="styles/legend/la5geolocated_0_64.png" /> -112.3<br />\
    <img src="styles/legend/la5geolocated_0_65.png" /> -111.7<br />\
    <img src="styles/legend/la5geolocated_0_66.png" /> -111.1<br />\
    <img src="styles/legend/la5geolocated_0_67.png" /> -110.5<br />\
    <img src="styles/legend/la5geolocated_0_68.png" /> -109.9<br />\
    <img src="styles/legend/la5geolocated_0_69.png" /> -109.3<br />\
    <img src="styles/legend/la5geolocated_0_70.png" /> -108.7<br />\
    <img src="styles/legend/la5geolocated_0_71.png" /> -108.1<br />\
    <img src="styles/legend/la5geolocated_0_72.png" /> -107.5<br />\
    <img src="styles/legend/la5geolocated_0_73.png" /> -106.9<br />\
    <img src="styles/legend/la5geolocated_0_74.png" /> -106.4<br />\
    <img src="styles/legend/la5geolocated_0_75.png" /> -105.8<br />\
    <img src="styles/legend/la5geolocated_0_76.png" /> -105.2<br />\
    <img src="styles/legend/la5geolocated_0_77.png" /> -104.6<br />\
    <img src="styles/legend/la5geolocated_0_78.png" /> -104.0<br />\
    <img src="styles/legend/la5geolocated_0_79.png" /> -103.4<br />\
    <img src="styles/legend/la5geolocated_0_80.png" /> -102.8<br />\
    <img src="styles/legend/la5geolocated_0_81.png" /> -102.2<br />\
    <img src="styles/legend/la5geolocated_0_82.png" /> -101.6<br />\
    <img src="styles/legend/la5geolocated_0_83.png" /> -101.0<br />\
    <img src="styles/legend/la5geolocated_0_84.png" /> -100.5<br />\
    <img src="styles/legend/la5geolocated_0_85.png" /> -99.9<br />\
    <img src="styles/legend/la5geolocated_0_86.png" /> -99.3<br />\
    <img src="styles/legend/la5geolocated_0_87.png" /> -98.7<br />\
    <img src="styles/legend/la5geolocated_0_88.png" /> -98.1<br />\
    <img src="styles/legend/la5geolocated_0_89.png" /> -97.5<br />\
    <img src="styles/legend/la5geolocated_0_90.png" /> -96.9<br />\
    <img src="styles/legend/la5geolocated_0_91.png" /> -96.3<br />\
    <img src="styles/legend/la5geolocated_0_92.png" /> -95.7<br />\
    <img src="styles/legend/la5geolocated_0_93.png" /> -95.1<br />\
    <img src="styles/legend/la5geolocated_0_94.png" /> -94.6<br />\
    <img src="styles/legend/la5geolocated_0_95.png" /> -94.0<br />\
    <img src="styles/legend/la5geolocated_0_96.png" /> -93.4<br />\
    <img src="styles/legend/la5geolocated_0_97.png" /> -92.8<br />\
    <img src="styles/legend/la5geolocated_0_98.png" /> -92.2<br />\
    <img src="styles/legend/la5geolocated_0_99.png" /> -91.6<br />\
    <img src="styles/legend/la5geolocated_0_100.png" /> -91.0<br />\
    <img src="styles/legend/la5geolocated_0_101.png" /> -90.4<br />\
    <img src="styles/legend/la5geolocated_0_102.png" /> -89.8<br />\
    <img src="styles/legend/la5geolocated_0_103.png" /> -89.2<br />\
    <img src="styles/legend/la5geolocated_0_104.png" /> -88.7<br />\
    <img src="styles/legend/la5geolocated_0_105.png" /> -88.1<br />\
    <img src="styles/legend/la5geolocated_0_106.png" /> -87.5<br />\
    <img src="styles/legend/la5geolocated_0_107.png" /> -86.9<br />\
    <img src="styles/legend/la5geolocated_0_108.png" /> -86.3<br />\
    <img src="styles/legend/la5geolocated_0_109.png" /> -85.7<br />\
    <img src="styles/legend/la5geolocated_0_110.png" /> -85.1<br />\
    <img src="styles/legend/la5geolocated_0_111.png" /> -84.5<br />\
    <img src="styles/legend/la5geolocated_0_112.png" /> -83.9<br />\
    <img src="styles/legend/la5geolocated_0_113.png" /> -83.3<br />\
    <img src="styles/legend/la5geolocated_0_114.png" /> -82.8<br />\
    <img src="styles/legend/la5geolocated_0_115.png" /> -82.2<br />\
    <img src="styles/legend/la5geolocated_0_116.png" /> -81.6<br />\
    <img src="styles/legend/la5geolocated_0_117.png" /> -81.0<br />\
    <img src="styles/legend/la5geolocated_0_118.png" /> -80.4<br />\
    <img src="styles/legend/la5geolocated_0_119.png" /> -79.8<br />\
    <img src="styles/legend/la5geolocated_0_120.png" /> -79.2<br />\
    <img src="styles/legend/la5geolocated_0_121.png" /> -78.6<br />\
    <img src="styles/legend/la5geolocated_0_122.png" /> -78.0<br />\
    <img src="styles/legend/la5geolocated_0_123.png" /> -77.4<br />\
    <img src="styles/legend/la5geolocated_0_124.png" /> -76.9<br />\
    <img src="styles/legend/la5geolocated_0_125.png" /> -76.3<br />\
    <img src="styles/legend/la5geolocated_0_126.png" /> -75.7<br />\
    <img src="styles/legend/la5geolocated_0_127.png" /> -75.1<br />\
    <img src="styles/legend/la5geolocated_0_128.png" /> -74.5<br />\
    <img src="styles/legend/la5geolocated_0_129.png" /> -73.9<br />\
    <img src="styles/legend/la5geolocated_0_130.png" /> -73.3<br />\
    <img src="styles/legend/la5geolocated_0_131.png" /> -72.7<br />\
    <img src="styles/legend/la5geolocated_0_132.png" /> -72.1<br />\
    <img src="styles/legend/la5geolocated_0_133.png" /> -71.6<br />\
    <img src="styles/legend/la5geolocated_0_134.png" /> -71.0<br />\
    <img src="styles/legend/la5geolocated_0_135.png" /> -70.4<br />\
    <img src="styles/legend/la5geolocated_0_136.png" /> -69.8<br />\
    <img src="styles/legend/la5geolocated_0_137.png" /> -69.2<br />\
    <img src="styles/legend/la5geolocated_0_138.png" /> -68.6<br />\
    <img src="styles/legend/la5geolocated_0_139.png" /> -68.0<br />\
    <img src="styles/legend/la5geolocated_0_140.png" /> -67.4<br />\
    <img src="styles/legend/la5geolocated_0_141.png" /> -66.8<br />\
    <img src="styles/legend/la5geolocated_0_142.png" /> -66.2<br />\
    <img src="styles/legend/la5geolocated_0_143.png" /> -65.7<br />\
    <img src="styles/legend/la5geolocated_0_144.png" /> -65.1<br />\
    <img src="styles/legend/la5geolocated_0_145.png" /> -64.5<br />\
    <img src="styles/legend/la5geolocated_0_146.png" /> -63.9<br />\
    <img src="styles/legend/la5geolocated_0_147.png" /> -63.3<br />\
    <img src="styles/legend/la5geolocated_0_148.png" /> -62.7<br />\
    <img src="styles/legend/la5geolocated_0_149.png" /> -62.1<br />\
    <img src="styles/legend/la5geolocated_0_150.png" /> -61.5<br />\
    <img src="styles/legend/la5geolocated_0_151.png" /> -60.9<br />\
    <img src="styles/legend/la5geolocated_0_152.png" /> -60.3<br />\
    <img src="styles/legend/la5geolocated_0_153.png" /> -59.8<br />\
    <img src="styles/legend/la5geolocated_0_154.png" /> -59.2<br />\
    <img src="styles/legend/la5geolocated_0_155.png" /> -58.6<br />\
    <img src="styles/legend/la5geolocated_0_156.png" /> -58.0<br />\
    <img src="styles/legend/la5geolocated_0_157.png" /> -57.4<br />\
    <img src="styles/legend/la5geolocated_0_158.png" /> -56.8<br />\
    <img src="styles/legend/la5geolocated_0_159.png" /> -56.2<br />\
    <img src="styles/legend/la5geolocated_0_160.png" /> -55.6<br />\
    <img src="styles/legend/la5geolocated_0_161.png" /> -55.0<br />\
    <img src="styles/legend/la5geolocated_0_162.png" /> -54.4<br />\
    <img src="styles/legend/la5geolocated_0_163.png" /> -53.9<br />\
    <img src="styles/legend/la5geolocated_0_164.png" /> -53.3<br />\
    <img src="styles/legend/la5geolocated_0_165.png" /> -52.7<br />\
    <img src="styles/legend/la5geolocated_0_166.png" /> -52.1<br />\
    <img src="styles/legend/la5geolocated_0_167.png" /> -51.5<br />\
    <img src="styles/legend/la5geolocated_0_168.png" /> -50.9<br />\
    <img src="styles/legend/la5geolocated_0_169.png" /> -50.3<br />\
    <img src="styles/legend/la5geolocated_0_170.png" /> -49.7<br />\
    <img src="styles/legend/la5geolocated_0_171.png" /> -49.1<br />\
    <img src="styles/legend/la5geolocated_0_172.png" /> -48.5<br />\
    <img src="styles/legend/la5geolocated_0_173.png" /> -48.0<br />\
    <img src="styles/legend/la5geolocated_0_174.png" /> -47.4<br />\
    <img src="styles/legend/la5geolocated_0_175.png" /> -46.8<br />\
    <img src="styles/legend/la5geolocated_0_176.png" /> -46.2<br />\
    <img src="styles/legend/la5geolocated_0_177.png" /> -45.6<br />\
    <img src="styles/legend/la5geolocated_0_178.png" /> -45.0<br />\
    <img src="styles/legend/la5geolocated_0_179.png" /> -44.4<br />\
    <img src="styles/legend/la5geolocated_0_180.png" /> -43.8<br />\
    <img src="styles/legend/la5geolocated_0_181.png" /> -43.2<br />\
    <img src="styles/legend/la5geolocated_0_182.png" /> -42.6<br />\
    <img src="styles/legend/la5geolocated_0_183.png" /> -42.1<br />\
    <img src="styles/legend/la5geolocated_0_184.png" /> -41.5<br />\
    <img src="styles/legend/la5geolocated_0_185.png" /> -40.9<br />\
    <img src="styles/legend/la5geolocated_0_186.png" /> -40.3<br />\
    <img src="styles/legend/la5geolocated_0_187.png" /> -39.7<br />\
    <img src="styles/legend/la5geolocated_0_188.png" /> -39.1<br />\
    <img src="styles/legend/la5geolocated_0_189.png" /> -38.5<br />\
    <img src="styles/legend/la5geolocated_0_190.png" /> -37.9<br />\
    <img src="styles/legend/la5geolocated_0_191.png" /> -37.3<br />\
    <img src="styles/legend/la5geolocated_0_192.png" /> -36.8<br />\
    <img src="styles/legend/la5geolocated_0_193.png" /> -36.2<br />\
    <img src="styles/legend/la5geolocated_0_194.png" /> -35.6<br />\
    <img src="styles/legend/la5geolocated_0_195.png" /> -35.0<br />\
    <img src="styles/legend/la5geolocated_0_196.png" /> -34.4<br />\
    <img src="styles/legend/la5geolocated_0_197.png" /> -33.8<br />\
    <img src="styles/legend/la5geolocated_0_198.png" /> -33.2<br />\
    <img src="styles/legend/la5geolocated_0_199.png" /> -32.6<br />\
    <img src="styles/legend/la5geolocated_0_200.png" /> -32.0<br />\
    <img src="styles/legend/la5geolocated_0_201.png" /> -31.4<br />\
    <img src="styles/legend/la5geolocated_0_202.png" /> -30.9<br />\
    <img src="styles/legend/la5geolocated_0_203.png" /> -30.3<br />\
    <img src="styles/legend/la5geolocated_0_204.png" /> -29.7<br />\
    <img src="styles/legend/la5geolocated_0_205.png" /> -29.1<br />\
    <img src="styles/legend/la5geolocated_0_206.png" /> -28.5<br />\
    <img src="styles/legend/la5geolocated_0_207.png" /> -27.9<br />\
    <img src="styles/legend/la5geolocated_0_208.png" /> -27.3<br />\
    <img src="styles/legend/la5geolocated_0_209.png" /> -26.7<br />\
    <img src="styles/legend/la5geolocated_0_210.png" /> -26.1<br />\
    <img src="styles/legend/la5geolocated_0_211.png" /> -25.5<br />\
    <img src="styles/legend/la5geolocated_0_212.png" /> -25.0<br />\
    <img src="styles/legend/la5geolocated_0_213.png" /> -24.4<br />\
    <img src="styles/legend/la5geolocated_0_214.png" /> -23.8<br />\
    <img src="styles/legend/la5geolocated_0_215.png" /> -23.2<br />\
    <img src="styles/legend/la5geolocated_0_216.png" /> -22.6<br />\
    <img src="styles/legend/la5geolocated_0_217.png" /> -22.0<br />\
    <img src="styles/legend/la5geolocated_0_218.png" /> -21.4<br />\
    <img src="styles/legend/la5geolocated_0_219.png" /> -20.8<br />\
    <img src="styles/legend/la5geolocated_0_220.png" /> -20.2<br />\
    <img src="styles/legend/la5geolocated_0_221.png" /> -19.6<br />\
    <img src="styles/legend/la5geolocated_0_222.png" /> -19.1<br />\
    <img src="styles/legend/la5geolocated_0_223.png" /> -18.5<br />\
    <img src="styles/legend/la5geolocated_0_224.png" /> -17.9<br />\
    <img src="styles/legend/la5geolocated_0_225.png" /> -17.3<br />\
    <img src="styles/legend/la5geolocated_0_226.png" /> -16.7<br />\
    <img src="styles/legend/la5geolocated_0_227.png" /> -16.1<br />\
    <img src="styles/legend/la5geolocated_0_228.png" /> -15.5<br />\
    <img src="styles/legend/la5geolocated_0_229.png" /> -14.9<br />\
    <img src="styles/legend/la5geolocated_0_230.png" /> -14.3<br />\
    <img src="styles/legend/la5geolocated_0_231.png" /> -13.7<br />\
    <img src="styles/legend/la5geolocated_0_232.png" /> -13.2<br />\
    <img src="styles/legend/la5geolocated_0_233.png" /> -12.6<br />\
    <img src="styles/legend/la5geolocated_0_234.png" /> -12.0<br />\
    <img src="styles/legend/la5geolocated_0_235.png" /> -11.4<br />\
    <img src="styles/legend/la5geolocated_0_236.png" /> -10.8<br />\
    <img src="styles/legend/la5geolocated_0_237.png" /> -10.2<br />\
    <img src="styles/legend/la5geolocated_0_238.png" /> -9.6<br />\
    <img src="styles/legend/la5geolocated_0_239.png" /> -9.0<br />\
    <img src="styles/legend/la5geolocated_0_240.png" /> -8.4<br />\
    <img src="styles/legend/la5geolocated_0_241.png" /> -7.8<br />\
    <img src="styles/legend/la5geolocated_0_242.png" /> -7.3<br />\
    <img src="styles/legend/la5geolocated_0_243.png" /> -6.7<br />\
    <img src="styles/legend/la5geolocated_0_244.png" /> -6.1<br />\
    <img src="styles/legend/la5geolocated_0_245.png" /> -5.5<br />\
    <img src="styles/legend/la5geolocated_0_246.png" /> -4.9<br />\
    <img src="styles/legend/la5geolocated_0_247.png" /> -4.3<br />\
    <img src="styles/legend/la5geolocated_0_248.png" /> -3.7<br />\
    <img src="styles/legend/la5geolocated_0_249.png" /> -3.1<br />\
    <img src="styles/legend/la5geolocated_0_250.png" /> -2.5<br />\
    <img src="styles/legend/la5geolocated_0_251.png" /> -1.9<br />\
    <img src="styles/legend/la5geolocated_0_252.png" /> -1.4<br />\
    <img src="styles/legend/la5geolocated_0_253.png" /> -0.8<br />\
    <img src="styles/legend/la5geolocated_0_254.png" /> 1.0<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/la5geolocated_0.png",
            attributions: ' ',
            projection: 'EPSG:4326',
            alwaysInRange: true,
            imageExtent: [367029.036648, 3738772.971391, 372315.036648, 3747553.971391]
        })
    });
var format_MetricContours_1 = new ol.format.GeoJSON();
var features_MetricContours_1 = format_MetricContours_1.readFeatures(json_MetricContours_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_MetricContours_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MetricContours_1.addFeatures(features_MetricContours_1);
var lyr_MetricContours_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MetricContours_1, 
                style: style_MetricContours_1,
                popuplayertitle: 'Metric Contours',
                interactive: true,
    title: 'Metric Contours<br />\
    <img src="styles/legend/MetricContours_1_0.png" /> 1<br />\
    <img src="styles/legend/MetricContours_1_1.png" /> <br />' });
var format_ImperialContours_2 = new ol.format.GeoJSON();
var features_ImperialContours_2 = format_ImperialContours_2.readFeatures(json_ImperialContours_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ImperialContours_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImperialContours_2.addFeatures(features_ImperialContours_2);
var lyr_ImperialContours_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImperialContours_2, 
                style: style_ImperialContours_2,
                popuplayertitle: 'Imperial Contours',
                interactive: true,
    title: 'Imperial Contours<br />\
    <img src="styles/legend/ImperialContours_2_0.png" /> 1<br />\
    <img src="styles/legend/ImperialContours_2_1.png" /> <br />' });

lyr_la5geolocated_0.setVisible(true);lyr_MetricContours_1.setVisible(false);lyr_ImperialContours_2.setVisible(true);
var layersList = [lyr_la5geolocated_0,lyr_MetricContours_1,lyr_ImperialContours_2];
lyr_MetricContours_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', 'rec index': 'rec index', 'tec index': 'tec index', });
lyr_ImperialContours_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', 'IMP': 'IMP', 'index': 'index', });
lyr_MetricContours_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'Range', 'ELEV': 'TextEdit', 'rec index': 'Range', 'tec index': 'Range', });
lyr_ImperialContours_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'Range', 'ELEV': 'TextEdit', 'IMP': 'Range', 'index': 'Range', });
lyr_MetricContours_1.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'ELEV': 'header label - visible with data', 'rec index': 'hidden field', 'tec index': 'hidden field', });
lyr_ImperialContours_2.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'ELEV': 'hidden field', 'IMP': 'header label - visible with data', 'index': 'hidden field', });
lyr_ImperialContours_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});