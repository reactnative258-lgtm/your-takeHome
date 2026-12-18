import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Button } from '@components/Button';
import { ThemeProvider } from '@config/theme/theme';

describe('Button', () => {
  it('renders title and calls onPress when enabled', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(
      <ThemeProvider>
        <Button title="Save Visit" onPress={onPress} />
      </ThemeProvider>,
    );

    await fireEvent.press(getByText('Save Visit'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(
      <ThemeProvider>
        <Button title="Save Visit" onPress={onPress} disabled />
      </ThemeProvider>,
    );

    await fireEvent.press(getByText('Save Visit'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
