import newsData from './data';
import News from '../../components/News';

const NewsList = () => {
    return (
        <div className="container">
            {newsData.map((item) => (
                <News
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    text={item.shortText}
                    date={item.date}
                    Img={item.Img}
                />
            ))}
        </div>
    );
};

export default NewsList;
