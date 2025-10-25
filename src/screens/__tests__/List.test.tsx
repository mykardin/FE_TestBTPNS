import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import List from '../List';
import axios from 'axios';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

// Spy Alert
jest.spyOn(Alert, 'alert');

describe('List Component', () => {
  const mockNavigate = jest.fn();
  const mockPush = jest.fn();

  beforeEach(() => {
    (useNavigation as jest.Mock).mockReturnValue({
      navigate: mockNavigate,
      push: mockPush,
    });
    jest.clearAllMocks();
  });

  it('renders loading indicator initially', () => {
    const { getByText } = render(<List />);
    expect(getByText(/FE Developer Candidate/)).toBeTruthy();
  });

  it('renders employee list after fetching data', async () => {
    const employees = [
      { id: '1', employee_name: 'Yudhistira', employee_age: '30', employee_salary: '5000' },
      { id: '2', employee_name: 'Kardin', employee_age: '25', employee_salary: '4000' },
    ];

    mockedAxios.get.mockResolvedValueOnce({ data: { data: employees } });

    const { getByText, queryByText } = render(<List />);

    await waitFor(() => {
      expect(getByText('Yudhistira')).toBeTruthy();
      expect(getByText('Kardin')).toBeTruthy();
      expect(queryByText(/Something went wrong/)).toBeNull();
    });
  });

  it('renders error message when fetch fails', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network Error'));

    const { getByText } = render(<List />);

    await waitFor(() => {
      expect(getByText(/Something went wrong/)).toBeTruthy();
    });
  });

  it('navigates to AddNew when Add Employee button pressed', () => {
    const { getByText } = render(<List />);
    fireEvent.press(getByText('Add Employee'));
    expect(mockPush).toHaveBeenCalledWith('AddNew');
  });

  it('ListCard Delete button triggers Alert', async () => {
    const employees = [
      { id: '1', employee_name: 'Yudhistira', employee_age: '30', employee_salary: '5000' },
    ];
    mockedAxios.get.mockResolvedValueOnce({ data: { data: employees } });

    const { getByText } = render(<List />);

    await waitFor(() => getByText('Yudhistira'));

    fireEvent.press(getByText('Delete'));

    expect(Alert.alert).toHaveBeenCalledWith(
      expect.stringContaining('Would you like to delete employee name (Yudhistira)?'),
      expect.any(String),
      expect.any(Array),
      { cancelable: true }
    );
  });

  it('ListCard Edit button navigates to Update', async () => {
    const employees = [
      { id: '1', employee_name: 'Yudhistira', employee_age: '30', employee_salary: '5000' },
    ];
    mockedAxios.get.mockResolvedValueOnce({ data: { data: employees } });

    const { getByText } = render(<List />);

    await waitFor(() => getByText('Yudhistira'));

    fireEvent.press(getByText('Edit'));
    expect(mockNavigate).toHaveBeenCalledWith('Update', { item: employees[0] });
  });
});
