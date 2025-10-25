import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import Update from '../Update';
import axios from 'axios';
import { Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock navigation
const mockNavigation = {
  push: jest.fn(),
  goBack: jest.fn(),
};

// Mock useRoute to provide item params
jest.mock('@react-navigation/native', () => ({
  useRoute: jest.fn(),
}));

describe('Update Component', () => {
  const mockItem = {
    id: '1',
    employee_name: 'Muhammad Yudhistira Kardin',
    employee_salary: '5000',
    employee_age: '30',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useRoute as jest.Mock).mockReturnValue({ params: { item: mockItem } });
  });

  it('renders correctly with existing data', () => {
    const { getByPlaceholderText, getByText } = render(<Update navigation={mockNavigation} />);

    expect(getByPlaceholderText('Full Name').props.value).toBe('Muhammad Yudhistira Kardin');
    expect(getByPlaceholderText('Salary').props.value).toBe('5000');
    expect(getByPlaceholderText('Age').props.value).toBe('30');
    expect(getByText('Update')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
  });

  it('updates input values when typing', () => {
    const { getByPlaceholderText } = render(<Update navigation={mockNavigation} />);
    
    const nameInput = getByPlaceholderText('Full Name');
    const salaryInput = getByPlaceholderText('Salary');
    const ageInput = getByPlaceholderText('Age');

    fireEvent.changeText(nameInput, 'Davina Karamoy');
    fireEvent.changeText(salaryInput, '7000abc'); // non-numeric removed
    fireEvent.changeText(ageInput, '28xyz'); // non-numeric removed

    expect(nameInput.props.value).toBe('Davina Karamoy');
    expect(salaryInput.props.value).toBe('7000');
    expect(ageInput.props.value).toBe('28');
  });

  it('submits update successfully', async () => {
    mockedAxios.put.mockResolvedValueOnce({
      data: { message: 'Employee updated successfully' },
    });
    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByText, getByPlaceholderText } = render(<Update navigation={mockNavigation} />);
    
    fireEvent.changeText(getByPlaceholderText('Full Name'), 'Davina Karamoy');
    fireEvent.changeText(getByPlaceholderText('Salary'), '7000');
    fireEvent.changeText(getByPlaceholderText('Age'), '28');
    
    fireEvent.press(getByText('Update'));

    await waitFor(() => {
      expect(mockedAxios.put).toHaveBeenCalledWith(
        `https://dummy.restapiexample.com/api/v1/update/1`,
        {
          employee_name: 'Davina Karamoy',
          employee_salary: '7000',
          employee_age: '28',
        }
      );
    });

    expect(alertSpy).toHaveBeenCalledWith('Success', 'Employee updated successfully');
    expect(mockNavigation.push).toHaveBeenCalledWith('List');
  });

  it('shows error alert on failed update', async () => {
    mockedAxios.put.mockRejectedValueOnce({
      response: { data: { message: 'Failed to update employee' } },
    });
    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByText, getByPlaceholderText } = render(<Update navigation={mockNavigation} />);
    
    fireEvent.changeText(getByPlaceholderText('Full Name'), 'Davina Karamoy');
    fireEvent.changeText(getByPlaceholderText('Salary'), '7000');
    fireEvent.changeText(getByPlaceholderText('Age'), '28');

    fireEvent.press(getByText('Update'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Error', 'Failed to update employee');
    });
  });

  it('calls goBack when Cancel is pressed', () => {
    const { getByText } = render(<Update navigation={mockNavigation} />);
    fireEvent.press(getByText('Cancel'));
    expect(mockNavigation.goBack).toHaveBeenCalled();
  });
});
