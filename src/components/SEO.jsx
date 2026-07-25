import { useEffect } from 'react';

const SEO = ({ title }) => {
    useEffect(() => {
        const baseTitle = "Markaz AI";
        if (title === "Best AI Platform") {
            document.title = `${baseTitle} - ${title}`;
        } else if (title) {
            document.title = `${baseTitle} - ${title}`;
        } else {
            document.title = baseTitle;
        }
    }, [title]);

    return null;
};

export default SEO;
