// submit.js
import { useReactFlow } from 'reactflow';
import { submitPipeline } from './utils/submitPipeline';

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const onSubmit = () => {
    submitPipeline(getNodes(), getEdges());
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <button type="submit" onClick={onSubmit}>
        Submit
      </button>
    </div>
  );
};
