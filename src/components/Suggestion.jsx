import './Suggestion.css'
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const Suggestion = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchError, setSearchError] = useState('');

    useEffect(() => {
        setSearchQuery(location.pathname === '/search'
            ? new URLSearchParams(location.search).get('q') ?? ''
            : '');
        setSearchError('');
    }, [location.pathname, location.search]);

    const handleSearch = (event) => {
        event.preventDefault();
        const query = searchQuery.trim();
        if (!query || query.length > 100) {
            setSearchError('検索語を1〜100文字で入力してください。');
            return;
        }

        setSearchQuery(query);
        setSearchError('');
        navigate(`/search?${new URLSearchParams({ q: query })}`);
    };

    return(
        <div className="suggestion">
            <form className="search-form" onSubmit={handleSearch} role="search">
                <input
                    type="search"
                    className="kennsaku"
                    placeholder="検索"
                    value={searchQuery}
                    onChange={(event) => {
                        setSearchQuery(event.target.value);
                        setSearchError('');
                    }}
                    aria-label="投稿とユーザー名を検索"
                    aria-describedby={searchError ? 'search-error' : undefined}
                />
                <button type="submit">検索</button>
            </form>
            {searchError ? <p id="search-error" role="alert">{searchError}</p> : null}
            <div className="kounyuu">
                <h1 className="hutomozi">プレミアムにサブスクライブ</h1>
                <h3 classname="kae">買え買え変え買え買え買え買え買え買え買え買え</h3>
              
                <a href="https://www.google.com/webhp?hl=ja&ictx=0&sa=X&ved=0ahUKEwjtvf-Kht6MAxWGh1YBHXZ2DUcQpYkNCAs" className="s" target="_blank">
                  購入
                </a>
            </div>  
            <div className="a">
                <h1>今何してる？</h1>

            </div>
        </div>
    )
}

export default Suggestion;