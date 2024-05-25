import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { Card, Col, Dropdown, Row } from 'react-bootstrap';
import SimpleBarReact from 'simplebar-react';
import Avatar from 'components/common/Avatar';
import { useEffect } from 'react';
import { quickLinks } from 'data/quickLinks';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment } from '@fortawesome/free-solid-svg-icons';

const FeedBack = () => {
  const [show, setShow] = useState(null);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.innerWidth < 1200 && setShow(false);
    });
  }, []);

  return (
    <Dropdown navbar={true} as="li" show={show} onToggle={() => setShow(!show)}>
      <Dropdown.Toggle
        bsPrefix="toggle"
        as={Link}
        to="#!"
        className="nav-link px-2 nine-dots"
      >
        {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="37"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="2" cy="2" r="2" fill="#6C6E71"></circle>
          <circle cx="2" cy="8" r="2" fill="#6C6E71"></circle>
          <circle cx="2" cy="14" r="2" fill="#6C6E71"></circle>
          <circle cx="8" cy="8" r="2" fill="#6C6E71"></circle>
          <circle cx="8" cy="14" r="2" fill="#6C6E71"></circle>
          <circle cx="14" cy="8" r="2" fill="#6C6E71"></circle>
          <circle cx="14" cy="14" r="2" fill="#6C6E71"></circle>
          <circle cx="8" cy="2" r="2" fill="#6C6E71"></circle>
          <circle cx="14" cy="2" r="2" fill="#6C6E71"></circle>
        </svg> */}
        <FontAwesomeIcon
          icon={faComment}
          transform="shrink-7"
          className="fs-4"
        />
      </Dropdown.Toggle>

      <Dropdown.Menu
        className="dropdown-menu-card dropdown-menu-end dropdown-caret dropdown-caret-bg"
        show={show}
      >
        <Card className="dropdown-menu-end shadow-none">
          <SimpleBarReact className="nav-quick-links">
            <Card.Body>
              <Row className="text-center g-0">
                {/* {quickLinks.map((item, index) => (
                  <QuickLinkItem key={index} {...item} {...index} />
                ))} */}
                <FeedbackForm />
                <Col xs={12}>
                  <Link to="#!" className="btn btn-outline-primary btn-sm mt-4">
                    Show more
                  </Link>
                </Col>
              </Row>
            </Card.Body>
          </SimpleBarReact>
        </Card>
      </Dropdown.Menu>
    </Dropdown>
  );
};

const FeedbackForm = () => {
  const [answers, setAnswers] = useState({
    question1: false,
    question2: false,
    question3: false
  });

  const [feedback, setFeedback] = useState('');

  const handleCheckboxChange = question => {
    setAnswers(prevAnswers => ({
      ...prevAnswers,
      [question]: !prevAnswers[question]
    }));
  };

  const handleFeedbackChange = event => {
    setFeedback(event.target.value);
  };

  const handleCancel = () => {
    // Add functionality for cancel button if needed
    console.log('Feedback form canceled');
  };

  const handleSubmit = () => {
    // Add functionality for submit button if needed
    console.log('Feedback submitted:', { answers, feedback });
  };

  return (
    <div>
      <h2>Give Feedback</h2>

      <div>
        <label>
          <input
            type="checkbox"
            checked={answers.question1}
            onChange={() => handleCheckboxChange('question1')}
          />
          Question 1:
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={answers.question2}
            onChange={() => handleCheckboxChange('question2')}
          />
          Question 2:
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={answers.question3}
            onChange={() => handleCheckboxChange('question3')}
          />
          Question 3:
        </label>
      </div>

      <div>
        <label>
          Additional Feedback:
          <textarea value={feedback} onChange={handleFeedbackChange} />
        </label>
      </div>

      <div>
        <button onClick={handleCancel}>Cancel</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
};

// const QuickLinkItem = ({ avatar, avatarText, img, title, link, hr }) => {
//   return (
//     <>
//       {hr ? (
//         <Col xs={12}>
//           <hr className="my-3 mx-n3 text-200" />
//         </Col>
//       ) : (
//         <Col xs={4}>
//           <a
//             className="d-block hover-bg-200 px-2 py-3 rounded-3 text-decoration-none"
//             target={'_blank'}
//             rel="noopener noreferrer"
//             href={link || '#!'}
//           >
//             {avatar && <Avatar src={avatar} size="2xl" />}
//             {avatarText && (
//               <Avatar
//                 isExact
//                 name={avatarText}
//                 size="2xl"
//                 mediaClass="fs-2 bg-soft-primary text-primary"
//               />
//             )}
//             {img && <img src={img} width={40} height={40} />}
//             <p
//               className={classNames(
//                 'mb-0 fw-medium text-800 text-truncate fs--2',
//                 {
//                   'pt-1': img
//                 }
//               )}
//             >
//               {title}
//             </p>
//           </a>
//         </Col>
//       )}
//     </>
//   );
// };

// QuickLinkItem.propTypes = {
//   avatar: PropTypes.string,
//   avatarText: PropTypes.string,
//   img: PropTypes.string,
//   title: PropTypes.string,
//   link: PropTypes.string,
//   hr: PropTypes.bool
// };

export default FeedBack;
