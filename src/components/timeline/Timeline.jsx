import './Timeline.css'
import { PostCard } from './PostCard';
import { useState,useEffect} from 'react';
import { PostForm } from './PostForm';
import { usePostModal } from '../../contexts/PostModalContext';
import { useAuth } from '../../contexts/AuthContext';

const FEED_TABS = [
  { key: 'recommended', label: 'おすすめ' },
  { key: 'following', label: 'フォロー中' },
];

const getFollowingState = (post) => {
  const candidates = [
    post?.isFollowing,
    post?.author?.isFollowing,
    post?.user?.isFollowing,
    post?.author?.followedByViewer,
    post?.user?.followedByViewer,
    post?.relationship?.isFollowing,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === 'boolean') {
      return candidate;
    }
  }

  return null;
};

const getPostAuthorName = (post) => (
  post?.username
  ?? post?.user?.username
  ?? post?.user?.name
  ?? post?.author?.username
  ?? post?.author?.name
  ?? 'Unknown User'
);

const getPostAuthorId = (post) => (
  post?.user_id
  ?? post?.userId
  ?? post?.authorId
  ?? post?.user?.id
  ?? post?.author?.id
  ?? null
);

export const Timeline = ({ searchQuery = '', isSearch = false }) => {
  const[posts,setPosts] =useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const { postVersion, notifyPosted } = usePostModal();
  const { isLoggedIn, token } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formKey, setFormKey] = useState(0);
  const [activeFeed, setActiveFeed] = useState('recommended');

  useEffect(() => {
    const controller = new AbortController();
    const init = async () => {
      setIsLoading(true);
      setLoadError('');
      try {
        const res = await fetch("http://localhost:3000/posts/", { signal: controller.signal });
        if (!res.ok) {
          throw new Error('Failed to load posts');
        }
        const data = await res.json();
        if (!Array.isArray(data)) {
          throw new Error('Invalid posts response');
        }
        setPosts(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setLoadError('投稿の取得に失敗しました。');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    init();
    return () => controller.abort();
  },[postVersion])

  const handleCreatePost = async ({ content, title }) => {
    if (!token) {
      setFormError('認証情報がありません。再ログインしてください。');
      return;
    }

    try {
      setIsSubmitting(true);
      setFormError('');

      const response = await fetch('http://localhost:3000/posts/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: content.trim(), title }),
      });

      if (!response.ok) {
        setFormError('投稿に失敗しました。');
        return;
      }

      notifyPosted();
      setFormKey((prev) => prev + 1);
    } catch {
      setFormError('サーバーに接続できませんでした。');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = (postId) => {
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
  };

  const hasFollowingMetadata = posts.some((post) => getFollowingState(post) !== null);
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const feedPosts = !isSearch && activeFeed === 'following'
    ? posts.filter((post) => getFollowingState(post) === true)
    : posts;
  const visiblePosts = normalizedQuery
    ? feedPosts.filter((post) => {
        const authorName = getPostAuthorName(post).toLocaleLowerCase();
        const content = typeof post?.content === 'string'
          ? post.content.toLocaleLowerCase()
          : '';
        const postId = post?.id == null ? '' : String(post.id);

        return authorName.includes(normalizedQuery)
          || content.includes(normalizedQuery)
          || postId.includes(normalizedQuery);
      })
    : feedPosts;

  const invalidSearch = isSearch && (!searchQuery.trim() || searchQuery.trim().length > 100);
  const emptyMessage = invalidSearch
    ? '検索語を1〜100文字で入力してください。'
    : isSearch
    ? '検索に一致する投稿がありません。'
    : activeFeed === 'following'
    ? hasFollowingMetadata
      ? 'フォロー中のユーザーの投稿はまだありません。'
      : 'フォロー中タブの判定に必要なユーザー情報が投稿データにまだ含まれていません。'
    : '表示できる投稿がありません。';

    return(
        <div className="kakoi1">
          <div className="timeline">
            {isSearch ? <h1 className="search-results-heading">検索結果：{searchQuery.trim()}</h1> : 'timeline'}
          </div>

          {!isSearch && isLoggedIn ? <PostForm key={formKey} onSubmit={handleCreatePost} /> : null}
          {!isSearch && isLoggedIn && formError ? <p>{formError}</p> : null}
          {!isSearch && isLoggedIn && isSubmitting ? <p>送信中...</p> : null}

          {!isSearch ? <div className="feed-toggle" role="tablist" aria-label="投稿一覧の切り替え">
            {FEED_TABS.map((tab) => {
              const isActive = activeFeed === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'feed-toggle-button is-active' : 'feed-toggle-button'}
                  onClick={() => setActiveFeed(tab.key)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div> : null}

         {invalidSearch ? <p className="timeline-empty-message">{emptyMessage}</p>
         : isLoading ? <p className="timeline-empty-message" role="status">読み込み中...</p>
         : loadError ? <p className="timeline-empty-message" role="alert">{loadError}</p>
         : visiblePosts.length > 0 ? visiblePosts.map((post, index) => (
          <PostCard 
          key={post.id ?? index}
          id={post.id}
          authorName={getPostAuthorName(post)}
          authorId={getPostAuthorId(post)}
          content={post.content}
          onDelete={handleDeletePost}
          />
         )) : <p className="timeline-empty-message">{emptyMessage}</p>}

     

      
      </div>

      
    );
}

export default Timeline;