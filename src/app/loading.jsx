import { ScaleLoader } from 'react-spinners';

const Loading = () => {
    return (
        <div className='min-h-screen flex justify-center items-center'>
            <ScaleLoader color='#d4a373'/>
        </div>
    );
};

export default Loading;