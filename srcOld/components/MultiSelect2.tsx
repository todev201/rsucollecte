import React from 'react';

import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

import { MultiSelect } from 'react-native-element-dropdown';

import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';


const DATA = [
  
    { label: 'Financière', value: '1#Financière' },

    { label: 'Distance', value: '2#Distance' },

    { label: 'Sécurité', value: '3#Sécurité' }, 

    { label: 'Autres', value: '4#Autres' }

   
];


const SelectionMultiple2 = () => {
    const auth = useAuth();
    const [selected, setSelected] = React.useState([]);


    const renderDataItem = (item:any) => {

        return (

            <View style={styles.item}>

                <Text style={styles.selectedTextStyle}>{item.label}</Text>

                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />

            </View>

        );

    };


    return (

        <View style={styles.container}>

            <MultiSelect

                style={styles.dropdown}

                placeholderStyle={styles.placeholderStyle}

                selectedTextStyle={styles.selectedTextStyle}

                inputSearchStyle={styles.inputSearchStyle}

                iconStyle={styles.iconStyle}

                data={DATA}
               

                labelField="label"

                valueField="value"

                placeholder="Quelles sont les raisons ?"

                value={selected}

                search

                searchPlaceholder="Rechercher..."

                onChange={item => {
                    auth?.raisonEducationEdit(item)

                    setSelected(item);
                    

                }}

                
                renderLeftIcon={() => (

                    <AntDesign

                        style={styles.icon}

                        color="black"

                        name="Safety"

                        size={20}

                    />

                )}

                renderItem={renderDataItem}

                renderSelectedItem={(item, unSelect) => (

                    <TouchableOpacity onPress={() => unSelect && unSelect(item)}>

                        <View style={styles.selectedStyle}>

                            <Text style={styles.textSelectedStyle}>{item.label}</Text>

                            <AntDesign color="red" name="delete" size={17} />

                        </View>

                    </TouchableOpacity>

                )}

            />

            <StatusBar />

        </View>

    );

}



const styles = StyleSheet.create({

    container: {

        backgroundColor: '#4169e1',

        paddingTop: 10,

        flex:1

    },

    dropdown: {
       

        height: 45,

        backgroundColor: '#4169e1',

        borderRadius: 12,

        padding: 12,
       
        borderColor:'white',
        borderWidth:1,

        shadowColor: 'black',

        shadowOffset: {

            width: 0,

            height: 1,

        },

        shadowOpacity: 0.2,

        shadowRadius: 1.41,


        elevation: 2,

    },

    placeholderStyle: {

        fontSize: 16,

    },

    selectedTextStyle: {

        fontSize: 14,
        color:'black'

    },

    iconStyle: {

        width: 20,

        height: 20,
        

    },

    inputSearchStyle: {

        height: 40,

        fontSize: 16,

    },

    icon: {

        marginRight: 5,
        color:'black'

    },

    item: {

        padding: 17,

        flexDirection: 'row',

        justifyContent: 'space-between',

        alignItems: 'center',
        color:'black'

    },

    selectedStyle: {
        color:'black',

        flexDirection: 'row',

        justifyContent: 'center',

        alignItems: 'center',

        borderRadius: 14,

        backgroundColor: 'black',

        shadowColor: 'black',

        marginTop: 8,

        marginRight: 12,

        paddingHorizontal: 12,

        paddingVertical: 8,

        shadowOffset: {

            width: 0,

            height: 1,

        },

        shadowOpacity: 0.2,

        shadowRadius: 1.41,


        elevation: 2,

    },

    textSelectedStyle: {

        marginRight: 5,

        fontSize: 16,
       

    },

});


export default SelectionMultiple2;
