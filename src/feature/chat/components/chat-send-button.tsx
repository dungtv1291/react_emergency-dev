import { Button } from '@/components/ui/button';
import React from 'react';

interface ChatSendButtonProps {
  handleSendMessage: () => void;
  disabled?: boolean;
}
export const ChatSendButton: React.FC<ChatSendButtonProps> = ({
  handleSendMessage,
  disabled
}) => {
  return (
    <Button
      disabled={disabled}
      className='w-6 h-6 flex items-center justify-center rounded-full'
      variant='ghost'
      size='icon'
      // type='button'
      onClick={handleSendMessage}>
      <img src='/patient/images/ico_paper-plane.png' alt='' />
    </Button>
  );
};
