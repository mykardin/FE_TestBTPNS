import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AddNew from '../AddNew';
import axios from 'axios';
import { Alert } from 'react-native';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock navigation
const mockNavigation = {
  push: jest.fn(),
  goBack: jest.fn(),
};

describe('AddNew Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByPlaceholderText, getByText } = render(<AddNew navigation={mockNavigation} />);
    
    expect(getByPlaceholderText('Full Name')).toBeTruthy();
    expect(getByPlaceholderText('Salary')).toBeTruthy();
    expect(getByPlaceholderText('Age')).toBeTruthy();
    expect(getByText('Submit')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
  });

  it('updates input values when typing', () => {
    const { getByPlaceholderText } = render(<AddNew navigation={mockNavigation} />);
    
    const nameInput = getByPlaceholderText('Full Name');
    const salaryInput = getByPlaceholderText('Salary');
    const ageInput = getByPlaceholderText('Age');

    fireEvent.changeText(nameInput, 'Muhammad Yudhistira Kardin');
    fireEvent.changeText(salaryInput, '5000abc'); // non-numeric chars should be removed
    fireEvent.changeText(ageInput, '30xyz'); // non-numeric chars should be removed

    expect(nameInput.props.value).toBe('Muhammad Yudhistira Kardin');
    expect(salaryInput.props.value).toBe('5000'); // only numbers
    expect(ageInput.props.value).toBe('30'); // only numbers
  });

  it('submits form successfully', async () => {
    mockedAxios.post.mockResolvedValueOnce({
      data: { message: 'Employee created successfully' },
    });

    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByText, getByPlaceholderText } = render(<AddNew navigation={mockNavigation} />);
    
    fireEvent.changeText(getByPlaceholderText('Full Name'), 'Davina Karamoy');
    fireEvent.changeText(getByPlaceholderText('Salary'), '7000');
    fireEvent.changeText(getByPlaceholderText('Age'), '28');
    
    fireEvent.press(getByText('Submit'));

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'https://dummy.restapiexample.com/api/v1/create',
        {
          employee_name: 'Davina Karamoy',
          employee_salary: '7000',
          employee_age: '28',
        }
      );
    });

    expect(alertSpy).toHaveBeenCalledWith('Success', 'Employee created successfully');
    expect(mockNavigation.push).toHaveBeenCalledWith('List');
  });

  it('shows error alert on failed submission', async () => {
    mockedAxios.post.mockRejectedValueOnce({
      response: { data: { message: 'Failed to create employee' } },
    });

    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByText, getByPlaceholderText } = render(<AddNew navigation={mockNavigation} />);
    
    fireEvent.changeText(getByPlaceholderText('Full Name'), 'Davina Karamoy');
    fireEvent.changeText(getByPlaceholderText('Salary'), '7000');
    fireEvent.changeText(getByPlaceholderText('Age'), '28');
    
    fireEvent.press(getByText('Submit'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Error', 'Failed to create employee');
    });
  });

  it('calls goBack when Cancel is pressed', () => {
    const { getByText } = render(<AddNew navigation={mockNavigation} />);
    fireEvent.press(getByText('Cancel'));
    expect(mockNavigation.goBack).toHaveBeenCalled();
  });
});
