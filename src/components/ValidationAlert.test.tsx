import React from 'react';
import { Alert } from 'react-native';
import renderer, { act } from 'react-test-renderer';
import ValidationAlert from './ValidationAlert';

describe('ValidationAlert', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows a native alert when visible', () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    let tree: renderer.ReactTestRenderer;

    act(() => {
      tree = renderer.create(
        <ValidationAlert
          visible
          message="Please select an item"
          type="error"
        />,
      );
    });

    expect(alertSpy).toHaveBeenCalledTimes(1);
    expect(alertSpy.mock.calls[0][0]).toBe('Error');
    expect(alertSpy.mock.calls[0][1]).toBe('Please select an item');
    expect(tree!.toJSON()).toBeNull();
  });

  it('calls onClose when the native alert is dismissed', () => {
    const onClose = jest.fn();
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

    act(() => {
      renderer.create(
        <ValidationAlert
          visible
          message="Please select an item"
          type="error"
          onClose={onClose}
        />,
      );
    });

    const buttons = alertSpy.mock.calls[0][2] as Array<{
      onPress?: () => void;
    }>;
    act(() => {
      buttons[0]?.onPress?.();
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('returns null when hidden', () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    let tree: renderer.ReactTestRenderer;

    act(() => {
      tree = renderer.create(
        <ValidationAlert
          visible={false}
          message="Please select an item"
          type="error"
        />,
      );
    });

    expect(alertSpy).not.toHaveBeenCalled();
    expect(tree!.toJSON()).toBeNull();
  });
});
