import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import App from '../App';

describe('App startup', () => {
  it('renders TodayVisitsScreen after rehydration', async () => {
    const { getByTestId, getByText } = await render(<App />);

    await waitFor(() => {
      expect(getByTestId('log-visit-button')).toBeTruthy();
      expect(getByText('No visits logged today')).toBeTruthy();
    });
  });
});
