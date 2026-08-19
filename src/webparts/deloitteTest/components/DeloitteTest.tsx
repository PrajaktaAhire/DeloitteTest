import * as React from 'react';
import styles from './DeloitteTest.module.scss';
import { IDeloitteTestProps } from './IDeloitteTestProps';

const DeloitteTest: React.FC<IDeloitteTestProps> = (props) => {

  const [selectedOptions, setSelectedOptions] = React.useState<number[]>([]);

  const options = [
    {
      id: 1,
      image: require('../assets/iron-man.jpg'),
      alt: 'Iron Man'
    },
    {
      id: 2,
      image: require('../assets/Complex_eLearning.png'),
      alt: 'Complex Learning'
    },
    {
      id: 3,
      image: require('../assets/ELearning.png'),
      alt: 'E Learning'
    },
    {
      id: 4,
      image: require('../assets/Medium_Complexity_E_Learning.png'),
      alt: 'Medium Complexity E Learning'
    }
  ];

  const handleCheckboxChange = (id: number): void => {

    setSelectedOptions((previous) => {

      if (previous.indexOf(id) !== -1) {
        return previous.filter((item) => item !== id);
      }

      return [...previous, id];
    });
  };

  const handleSubmit = (): void => {

    console.log('Selected options:', selectedOptions);

    alert(
      'Selected options: ' + selectedOptions.length
    );
  };

  return (
    <div className={styles.container}>

      {/* Question Section */}

      <div className={styles.questionSection}>

        <div className={styles.questionBox}>

          <h5>Question</h5>

          <p className={styles.questionNo}>
            <b>01/02</b>
          </p>

        </div>

        <div className={styles.rightSection}>

          <div className={styles.questionContent}>

            <p>
              Below are three options on how to respond to the scenario above.
              Imagine the client side pings you and tells that they have a
              personal emergency and will need to be away from work.
            </p>

            <p>
              You will...
            </p>

          </div>

          <p className={styles.instruction}>

            Below are three options on how to respond to the scenario above.
            Please choose the response that resonates most with you and click
            <strong> Next </strong>
            to proceed.

          </p>

        </div>

      </div>


      {/* Options */}

      <div className={styles.cardGrid}>

        {options.map((option) => (

          <div
            className={styles.optionCard}
            key={option.id}
          >

            <img
              src={option.image}
              alt={option.alt}
            />

            <div className={styles.checkBox}>

              <input
                className={styles.formCheckInput}
                type="checkbox"
                checked={
                  selectedOptions.indexOf(option.id) !== -1
                }
                onChange={() => handleCheckboxChange(option.id)}
              />

            </div>

          </div>

        ))}

      </div>


      {/* Submit Button */}

      <div className={styles.submitContainer}>

        <button
          className={styles.submitBtn}
          onClick={handleSubmit}
        >
          Submit
        </button>

      </div>

    </div>
  );
};

export default DeloitteTest;