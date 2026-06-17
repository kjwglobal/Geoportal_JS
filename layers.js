var wms_layers = [];

var format_Bugprzebiegzdanychhydrograficnzych_0 = new ol.format.GeoJSON();
var features_Bugprzebiegzdanychhydrograficnzych_0 = format_Bugprzebiegzdanychhydrograficnzych_0.readFeatures(json_Bugprzebiegzdanychhydrograficnzych_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bugprzebiegzdanychhydrograficnzych_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bugprzebiegzdanychhydrograficnzych_0.addFeatures(features_Bugprzebiegzdanychhydrograficnzych_0);
var lyr_Bugprzebiegzdanychhydrograficnzych_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bugprzebiegzdanychhydrograficnzych_0, 
                style: style_Bugprzebiegzdanychhydrograficnzych_0,
                popuplayertitle: 'Bug-przebieg z danych hydrograficnzych',
                interactive: true,
                title: '<img src="styles/legend/Bugprzebiegzdanychhydrograficnzych_0.png" /> Bug-przebieg z danych hydrograficnzych'
            });
var format_Bugprzebieghistoryczny_1 = new ol.format.GeoJSON();
var features_Bugprzebieghistoryczny_1 = format_Bugprzebieghistoryczny_1.readFeatures(json_Bugprzebieghistoryczny_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bugprzebieghistoryczny_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bugprzebieghistoryczny_1.addFeatures(features_Bugprzebieghistoryczny_1);
var lyr_Bugprzebieghistoryczny_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bugprzebieghistoryczny_1, 
                style: style_Bugprzebieghistoryczny_1,
                popuplayertitle: 'Bug-przebieg historyczny',
                interactive: true,
                title: '<img src="styles/legend/Bugprzebieghistoryczny_1.png" /> Bug-przebieg historyczny'
            });
var format_Bugprzebiegzdanychsatelitarnych_2 = new ol.format.GeoJSON();
var features_Bugprzebiegzdanychsatelitarnych_2 = format_Bugprzebiegzdanychsatelitarnych_2.readFeatures(json_Bugprzebiegzdanychsatelitarnych_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bugprzebiegzdanychsatelitarnych_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bugprzebiegzdanychsatelitarnych_2.addFeatures(features_Bugprzebiegzdanychsatelitarnych_2);
var lyr_Bugprzebiegzdanychsatelitarnych_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bugprzebiegzdanychsatelitarnych_2, 
                style: style_Bugprzebiegzdanychsatelitarnych_2,
                popuplayertitle: 'Bug-przebieg z danych satelitarnych',
                interactive: true,
                title: '<img src="styles/legend/Bugprzebiegzdanychsatelitarnych_2.png" /> Bug-przebieg z danych satelitarnych'
            });
var format_Obszarnaktrymrzekapynazawsze_3 = new ol.format.GeoJSON();
var features_Obszarnaktrymrzekapynazawsze_3 = format_Obszarnaktrymrzekapynazawsze_3.readFeatures(json_Obszarnaktrymrzekapynazawsze_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obszarnaktrymrzekapynazawsze_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obszarnaktrymrzekapynazawsze_3.addFeatures(features_Obszarnaktrymrzekapynazawsze_3);
var lyr_Obszarnaktrymrzekapynazawsze_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obszarnaktrymrzekapynazawsze_3, 
                style: style_Obszarnaktrymrzekapynazawsze_3,
                popuplayertitle: 'Obszar na którym rzeka płynęła zawsze',
                interactive: true,
                title: '<img src="styles/legend/Obszarnaktrymrzekapynazawsze_3.png" /> Obszar na którym rzeka płynęła zawsze'
            });
var format_Obszarnaktrymrekapyneakiedykolwiek_4 = new ol.format.GeoJSON();
var features_Obszarnaktrymrekapyneakiedykolwiek_4 = format_Obszarnaktrymrekapyneakiedykolwiek_4.readFeatures(json_Obszarnaktrymrekapyneakiedykolwiek_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obszarnaktrymrekapyneakiedykolwiek_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obszarnaktrymrekapyneakiedykolwiek_4.addFeatures(features_Obszarnaktrymrekapyneakiedykolwiek_4);
var lyr_Obszarnaktrymrekapyneakiedykolwiek_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obszarnaktrymrekapyneakiedykolwiek_4, 
                style: style_Obszarnaktrymrekapyneakiedykolwiek_4,
                popuplayertitle: 'Obszar na którym reka płyneła kiedykolwiek',
                interactive: true,
                title: '<img src="styles/legend/Obszarnaktrymrekapyneakiedykolwiek_4.png" /> Obszar na którym reka płyneła kiedykolwiek'
            });

lyr_Bugprzebiegzdanychhydrograficnzych_0.setVisible(true);lyr_Bugprzebieghistoryczny_1.setVisible(true);lyr_Bugprzebiegzdanychsatelitarnych_2.setVisible(true);lyr_Obszarnaktrymrzekapynazawsze_3.setVisible(true);lyr_Obszarnaktrymrekapyneakiedykolwiek_4.setVisible(true);
var layersList = [lyr_Bugprzebiegzdanychhydrograficnzych_0,lyr_Bugprzebieghistoryczny_1,lyr_Bugprzebiegzdanychsatelitarnych_2,lyr_Obszarnaktrymrzekapynazawsze_3,lyr_Obszarnaktrymrekapyneakiedykolwiek_4];
lyr_Bugprzebiegzdanychhydrograficnzych_0.set('fieldAliases', {'FID_': 'FID_', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Pole': 'Pole', 'obwod': 'obwod', 'wsp': 'wsp', });
lyr_Bugprzebieghistoryczny_1.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Pole': 'Pole', 'obwod': 'obwod', 'wsp_zwar': 'wsp_zwar', });
lyr_Bugprzebiegzdanychsatelitarnych_2.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Pole': 'Pole', 'obwod': 'obwod', 'wsp': 'wsp', });
lyr_Obszarnaktrymrzekapynazawsze_3.set('fieldAliases', {'FID_rzeka1': 'FID_rzeka1', 'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Pole': 'Pole', 'obwod': 'obwod', 'wsp_zwar': 'wsp_zwar', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_1': 'FID_1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'Pole_1': 'Pole_1', 'obwod_1': 'obwod_1', 'wsp': 'wsp', 'FID_Raster': 'FID_Raster', 'Id_12': 'Id_12', 'gridcode': 'gridcode', 'Pole_12': 'Pole_12', 'obwod_12': 'obwod_12', 'wsp_1': 'wsp_1', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Obszarnaktrymrekapyneakiedykolwiek_4.set('fieldAliases', {'FID_rzeka1': 'FID_rzeka1', 'Shape_Leng': 'Shape_Leng', 'Pole': 'Pole', 'obwod': 'obwod', 'wsp_zwar': 'wsp_zwar', 'FID_Raster': 'FID_Raster', 'Id_1': 'Id_1', 'gridcode': 'gridcode', 'Pole_1': 'Pole_1', 'obwod_1': 'obwod_1', 'wsp': 'wsp', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_1': 'FID_1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'Pole_12': 'Pole_12', 'obwod_12': 'obwod_12', 'wsp_1': 'wsp_1', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Bugprzebiegzdanychhydrograficnzych_0.set('fieldImages', {'FID_': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Pole': 'TextEdit', 'obwod': 'TextEdit', 'wsp': 'TextEdit', });
lyr_Bugprzebieghistoryczny_1.set('fieldImages', {'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Pole': 'TextEdit', 'obwod': 'TextEdit', 'wsp_zwar': 'TextEdit', });
lyr_Bugprzebiegzdanychsatelitarnych_2.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Pole': 'TextEdit', 'obwod': 'TextEdit', 'wsp': 'TextEdit', });
lyr_Obszarnaktrymrzekapynazawsze_3.set('fieldImages', {'FID_rzeka1': 'TextEdit', 'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Pole': 'TextEdit', 'obwod': 'TextEdit', 'wsp_zwar': 'TextEdit', 'FID_HYDRO_': 'TextEdit', 'FID_1': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'Pole_1': 'TextEdit', 'obwod_1': 'TextEdit', 'wsp': 'TextEdit', 'FID_Raster': 'TextEdit', 'Id_12': 'TextEdit', 'gridcode': 'TextEdit', 'Pole_12': 'TextEdit', 'obwod_12': 'TextEdit', 'wsp_1': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Obszarnaktrymrekapyneakiedykolwiek_4.set('fieldImages', {'FID_rzeka1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Pole': 'TextEdit', 'obwod': 'TextEdit', 'wsp_zwar': 'TextEdit', 'FID_Raster': 'TextEdit', 'Id_1': 'TextEdit', 'gridcode': 'TextEdit', 'Pole_1': 'TextEdit', 'obwod_1': 'TextEdit', 'wsp': 'TextEdit', 'FID_HYDRO_': 'TextEdit', 'FID_1': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'Pole_12': 'TextEdit', 'obwod_12': 'TextEdit', 'wsp_1': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Bugprzebiegzdanychhydrograficnzych_0.set('fieldLabels', {'FID_': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Pole': 'no label', 'obwod': 'no label', 'wsp': 'no label', });
lyr_Bugprzebieghistoryczny_1.set('fieldLabels', {'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Pole': 'no label', 'obwod': 'no label', 'wsp_zwar': 'no label', });
lyr_Bugprzebiegzdanychsatelitarnych_2.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Pole': 'no label', 'obwod': 'no label', 'wsp': 'no label', });
lyr_Obszarnaktrymrzekapynazawsze_3.set('fieldLabels', {'FID_rzeka1': 'no label', 'Id': 'no label', 'Shape_Leng': 'no label', 'Pole': 'no label', 'obwod': 'no label', 'wsp_zwar': 'no label', 'FID_HYDRO_': 'no label', 'FID_1': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'Pole_1': 'no label', 'obwod_1': 'no label', 'wsp': 'no label', 'FID_Raster': 'no label', 'Id_12': 'no label', 'gridcode': 'no label', 'Pole_12': 'no label', 'obwod_12': 'no label', 'wsp_1': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Obszarnaktrymrekapyneakiedykolwiek_4.set('fieldLabels', {'FID_rzeka1': 'no label', 'Shape_Leng': 'no label', 'Pole': 'no label', 'obwod': 'no label', 'wsp_zwar': 'no label', 'FID_Raster': 'no label', 'Id_1': 'no label', 'gridcode': 'no label', 'Pole_1': 'no label', 'obwod_1': 'no label', 'wsp': 'no label', 'FID_HYDRO_': 'no label', 'FID_1': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'Pole_12': 'no label', 'obwod_12': 'no label', 'wsp_1': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Obszarnaktrymrekapyneakiedykolwiek_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});