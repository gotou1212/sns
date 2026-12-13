import './Suggestion.css'

export const Suggestion = ({ searchQuery, onSearchChange }) => {
    return(
        <div className="suggestion">
            <input
                type="search"
                className="kennsaku"
                placeholder="検索"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="投稿とユーザー名を検索"
            />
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