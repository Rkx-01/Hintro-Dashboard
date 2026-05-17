import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Modal } from './Modal';
import { StarRating } from './StarRating';
import { Button } from './Button';
import { useAuth } from '../context/AuthContext';
import './FeedbackModal.css';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3;

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const { userId } = useAuth();
  const [step, setStep] = useState<Step>(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleRatingChange = (val: number) => {
    setRating(val);
    setStep(2);
  };

  const handleSubmit = () => {
    const feedback = {
      id: Date.now().toString(),
      userId,
      rating,
      comment,
      sentiment: rating >= 3 ? 'positive' : 'negative',
      submittedAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem('hintro_feedback') || '[]');
    existing.push(feedback);
    localStorage.setItem('hintro_feedback', JSON.stringify(existing));

    setStep(3);
  };

  const handleClose = () => {
    onClose();
    // Reset for next time
    setTimeout(() => {
      setStep(1);
      setRating(0);
      setComment('');
    }, 300);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={step < 3 ? "Give Feedback" : undefined}
      showCloseButton={step === 3}
    >
      <div className="feedback-flow">
        {step === 1 && (
          <div className="step-content">
            <p className="step-subtitle">Describe your experience using Hintro…</p>
            <StarRating value={rating} onChange={handleRatingChange} />
            <div className="step-footer">
              <Button variant="outline" onClick={handleClose}>← Back</Button>
              <Button variant="primary" disabled>Submit</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-content">
            <p className="step-subtitle">Describe your experience using Hintro…</p>
            <StarRating value={rating} onChange={setRating} />

            <div className="comment-section">
              <label className="comment-label">
                {rating >= 3 ? "What did you like the most?" : "What frustrated you or felt confusing?"}
              </label>
              <textarea
                className="comment-input"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts..."
                rows={4}
              />
            </div>

            <div className="step-footer">
              <Button variant="outline" onClick={() => setStep(1)}>← Back</Button>
              <Button variant="primary" onClick={handleSubmit}>Submit</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-content success-step">
            <div className="success-icon">
              <Star size={40} fill="var(--color-star-filled)" color="var(--color-star-filled)" />
            </div>
            <h2 className="success-title">Thank you for your feedback!!</h2>
            <p className="success-desc">
              Our team reviews every suggestion to improve AI responses, workflows, and overall experience.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};
