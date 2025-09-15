import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

const Timer = ({ timer, setTimer, handleSubmit }) => {
  useEffect(() => {
    if (timer <= 0) {
      handleSubmit();
      return;
    }

    const countdown = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(countdown);
  }, [timer, setTimer, handleSubmit]);

  const formatTime = () => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    return `${minutes < 10 ? '0' + minutes : minutes}:${
      seconds < 10 ? '0' + seconds : seconds
    }`;
  };

  return (
    <div className="text-right text-gray-600">
      Time Left: {formatTime()}
    </div>
  );
};

Timer.propTypes = {
  timer: PropTypes.number.isRequired,
  setTimer: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default Timer;
