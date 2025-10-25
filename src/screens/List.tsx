import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { result } from 'lodash';

const ListCard = ({item} :any) => {
    const navigation = useNavigation();
    const id = result(item, 'id', '');
    const employee_name = result(item, 'employee_name', '');
    const employee_age = result(item, 'employee_age', '');
    const employee_salary = result(item, 'employee_salary', '');
    const handleDelete = () => {
    Alert.alert(
      'Would you like to delete employee name (' + employee_name + ')?',
      'If you are sure to delete this employee then click Agree button or if you are not willing to delete just click Disagree.',
      [
        {
          text: 'Agree',
          style: 'destructive',
          onPress: async () => {
            try {
                const response = await axios.delete(`https://dummy.restapiexample.com/api/v1/delete/${id}`);
                Alert.alert('Success', response.data.message);
                navigation.push('List');
            } catch (err) {
                Alert.alert('Error', 'Something went wrong.');
            }
          },
        },
        { text: 'Disagree', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };
  return (
    <View style={styles.itemContainer}>
        <View style={styles.infoItemContainer}>
            <Text style={styles.idText}>{id}</Text>
            <Text style={styles.employeeNameText}>{employee_name}</Text>
            <Text style={styles.itemText}>Employee Age : {employee_age}</Text>
            <Text style={styles.itemText}>Employee Salary : {employee_salary}</Text>
        </View>
        <View style={styles.buttonItemContainer}>
            <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('Update', {item})}>
                <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete()}>
                <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

const List = ({navigation} :any) => {
    const [employeeList, setEmployeeList] = useState([]);
    const [isLoading, setLoading] = useState(true); 
    const [error, setError] = useState(null); 
    useEffect(() => {
        const fetchData = async () => {
        try {
            const response = await axios.get('https://dummy.restapiexample.com/api/v1/employees');
            setEmployeeList(response.data.data); 
        } catch (err) {
            setError(err.message); 
        } finally {
            setLoading(false);
        }
        };
        fetchData();
    }, []);
  return (
    <View style={styles.screenContainer}>
        <View style={styles.creditContainer}>
            <Text>FE Developer Candidate</Text>
            <Text>Muhammad Yudhistira Kardin</Text>
        </View>
        <View style={styles.addButtonContainer}>
            <TouchableOpacity style={styles.addButton} onPress={() => {navigation.push('AddNew');}}>
                <Text style={styles.buttonText}>Add Employee</Text>
            </TouchableOpacity>
        </View>
        <View style={styles.titleContainer}>
            <Text style={styles.titleText}>Employee Lists:</Text>
        </View>
        <View style={styles.employeeCardContainer}>
            {
            isLoading ? ( 
                <ActivityIndicator/> 
            ) 
            :
            error ? ( 
                <Text style={styles.errorText}>Something went wrong. Maybe we got bad request 429 means Too Many Requests because this URL from Dummy is open for public. Please try again to refresh this screen.</Text> 
            ) 
            :
            <FlatList
                data={employeeList}
                numColumns={1}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ListCard item={item} />}
            />
            }
        </View>
    </View>
  )
}

export default List

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    creditContainer: {
        margin: 30,
        alignItems: 'center',
    },
    addButtonContainer: {
        flexDirection: 'row',
        margin: 30,
        borderRadius: 10,
        backgroundColor: '#b6b6b6ff',
        alignItems: 'center',
    },
    addButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: 20 * 2,
        borderRadius: 20,
    },
    buttonText: {
        color: 'white',
    },
    titleContainer: {
        marginHorizontal: 20,
        marginBottom: 30,
    },
    titleText: {
        fontSize: 20,
        fontFamily: 'Bold',
    },
    employeeCardContainer: {
        flex: 1,
        backgroundColor: '#ffffffff',
        alignItems: 'center',
        paddingBottom: 100,
    },
    errorText: {
        fontSize: 20,
        color: 'red',
        margin: 100,
    },
    itemContainer: {
        width: 350,
        height: 200,
        borderRadius: 20,
        borderColor: '#b6b6b6ff',
        backgroundColor: '#eeeeeeff',
        marginBottom: 30,
    },
    infoItemContainer: {
        marginLeft: 20,
        marginTop: 20,
        marginBottom: 20,
    },
    idText: {
        color: 'red',
    },
    employeeNameText: {
        fontFamily: 'bold',
        color: 'black',
    },
    itemText: {
        color: 'black',
    },
    buttonItemContainer: {
        flexDirection: 'row',
        marginLeft: 20,
        marginRight: 20
    },
    editButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 30,
        borderRadius: 10,
        backgroundColor: '#b6b6b6ff',
        marginRight: 20,
    },
    deleteButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 30,
        borderRadius: 10,
        backgroundColor: '#ff0000ff',
    },
})