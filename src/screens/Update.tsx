import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { result } from 'lodash';
import axios from 'axios';

const Update = ({navigation} :any) => {
  const route = useRoute();
  const item = result(route, 'params.item', {});
  const id = result(item, 'id', '');
  const existing_employee_name = result(item, 'employee_name', '');
  const existing_employee_salary = result(item, 'employee_salary', '');
  const existing_employee_age = result(item, 'employee_age', '');
  const [employee_name, setEmployeeName] = useState(existing_employee_name);
  const [employee_salary, setEmployeeSalary] = useState(existing_employee_salary);
  const [employee_age, setEmployeeAge] = useState(existing_employee_age);
  const handleChangeSalary = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    setEmployeeSalary(numericValue);
  };
  const handleChangeAge = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    setEmployeeAge(numericValue);
  };
  const handleUpdate = () => {
    axios.put(`https://dummy.restapiexample.com/api/v1/update/${id}`, {
      employee_name: employee_name,
      employee_salary: employee_salary,
      employee_age: employee_age
    })
    .then(response => {
      Alert.alert('Success', response.data.message);
      navigation.push('List');
    })
    .catch(error => {
      Alert.alert('Error', error.response.data.message);
    });
  };
  return (
    <View style={styles.screenContainer}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Update Employee</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Full Name"
          placeholderTextColor={'#000000'}
          value={employee_name}
          onChangeText={setEmployeeName}
          style={styles.textInput}
        />
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Salary"
          placeholderTextColor={'#000000'}
          value={employee_salary}
          onChangeText={handleChangeSalary}
          style={styles.textInput}
          keyboardType="numeric"
        />
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Age"
          placeholderTextColor={'#000000'}
          value={employee_age}
          onChangeText={handleChangeAge}
          style={styles.textInput}
          keyboardType="numeric"
          maxLength={3}
        />
      </View>
      <View style={styles.buttonItemContainer}>
        <TouchableOpacity style={styles.updateButton} onPress={() => handleUpdate()}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={() => {navigation.goBack();}}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Update

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  titleContainer: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  titleText: {
    fontSize: 20,
    fontFamily: 'Bold',
  },
  inputContainer: {
    borderRadius: 10,
    backgroundColor: '#eeeeeeff',
    marginTop: 20,
    marginHorizontal: 20,
  },
  textInput: {
    color: '#000000',
    marginLeft: 10,
  },
  buttonItemContainer: {
    flexDirection: 'row',
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20
  },
  updateButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#b6b6b6ff',
    marginRight: 20,
  },
  cancelButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#ff0000ff',
  },
  buttonText: {
    color: 'white',
  },
})