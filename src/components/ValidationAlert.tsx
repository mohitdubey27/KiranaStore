import React, { useEffect } from 'react';
import { Alert } from 'react-native';

interface ValidationAlertProps {
  visible?: boolean;
  message?: string;
  type?: 'error' | 'success' | 'warning';
  onClose?: () => void;
}

const ValidationAlert: React.FC<ValidationAlertProps> = ({
  visible = false,
  message,
  type = 'error',
  onClose,
}) => {
  const colorsByType = {
    error: {
      title: 'Error',
    },
    success: {
      title: 'Success',
    },
    warning: {
      title: 'Warning',
    },
  } as const;

  const palette = colorsByType[type];

  useEffect(() => {
    if (!visible || !message) {
      return;
    }

    Alert.alert(palette.title, message, [
      {
        text: 'OK',
        onPress: onClose,
      },
    ]);
  }, [visible, message, onClose, palette.title]);

  return null;
};

export default ValidationAlert;
