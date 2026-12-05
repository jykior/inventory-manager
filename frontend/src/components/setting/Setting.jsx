import { useState } from "react";
import {
  deleteAccount,
  guestLogout,
  updateEmail,
  updatePassword,
  updateNickname,
} from "../../api/authApi";
import { Megaphone, UserPen, Settings } from "lucide-react";
import "./Setting.css";

function Setting({ user, onUserUpdated, onAccountDeleted }) {
  const [isDeleteAccountModalOpen, setIsDeleteAccountModalOpen] =
    useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isNicknameModalOpen, setIsNicknameModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const showMessage = (text, type) => {
    setMessage({ text: text, type: type });

    setTimeout(() => {
      setMessage({ text: "", type: "" });
    }, 5000);
  };

  const handleUpdateEmail = async () => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email.trim()) {
      showMessage("※メールアドレスを入力してください※", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showMessage("※正しいメールアドレスを入力してください※", "error");
      return;
    }
    try {
      const updatedUser = await updateEmail(email);
      onUserUpdated(updatedUser);
      setEmail("");
      setIsEmailModalOpen(false);
      showMessage("◎メールアドレスを変更しました", "success");
    } catch (error) {
      if (error.message === "EMAIL_ALREADY_EXISTS") {
        showMessage("※このメールアドレスはすでに登録されています※", "error");
      } else if (error.message === "EMAIL_REQUEST_INVALID") {
        showMessage("※正しいメールアドレスを入力してください※", "error");
      } else {
        showMessage("※メールアドレスの変更に失敗しました※", "error");
      }
    }
  };

  const handleUpdatePassword = async () => {
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#]{6,32}$/;
    if (!password || !confirmPassword) {
      showMessage("※未入力の項目があります※", "error");
      return;
    }
    if (!passwordPattern.test(password)) {
      showMessage(
        "※パスワードは6~32字の半角英数字･記号で入力してください※",
        "error",
      );
      return;
    }
    if (password !== confirmPassword) {
      showMessage("※パスワードが一致していません※", "error");
      return;
    }
    try {
      await updatePassword(password);

      setPassword("");
      setConfirmPassword("");
      setIsPasswordModalOpen(false);
      showMessage("◎パスワードを変更しました", "success");
    } catch (error) {
      if (error.message === "SAME_PASSWORD") {
        showMessage("※現在と同じパスワードは設定できません※", "error");
      } else if (error.message === "PASSWORD_REQUEST_INVALID") {
        showMessage("※正しいパスワードを入力してください※", "error");
      } else {
        showMessage("※パスワードの変更に失敗しました※", "error");
      }
    }
  };

  const handleUpdateNickname = async () => {
    if (!nickname.trim()) {
      showMessage("※ニックネームを入力してください※", "error");
      return;
    }
    if (nickname.trim().length > 20) {
      showMessage("※ニックネームは20字以内で入力してください※", "error");
      return;
    }
    try {
      const updatedUser = await updateNickname(nickname.trim());
      onUserUpdated(updatedUser);
      setNickname("");
      setIsNicknameModalOpen(false);

      showMessage("◎ニックネームを変更しました", "success");
    } catch (error) {
      if (error.message === "NICKNAME_REQUEST_INVALID") {
        showMessage("※ニックネームは20字以内で入力してください※", "error");
      } else {
        showMessage("※ニックネームの変更に失敗しました※", "error");
      }
    }
  };

  const handleDeleteAccount = async () => {
    try {
      if (user?.role === "GUEST") {
        await guestLogout();
      } else {
        await deleteAccount();
      }
      onAccountDeleted();
    } catch {
      showMessage("退会に失敗しました", "error");
    }
    setIsDeleteAccountModalOpen(false);
  };

  return (
    <div>
      <h1 className="page-title">
        <Settings size={32} />
        設定
      </h1>
      <div className="message-area">
        {message.type === "success" && (
          <p className="success-message">{message.text}</p>
        )}
      </div>

      <div className="setting-list">
        <div className="setting-card">
          <div className="setting-card-title">
            <span className="setting-icon">
              <UserPen size={24} />
            </span>
            <h2>アカウント設定</h2>
          </div>
          <div className="setting-item">
            <span className="setting-label">メールアドレス</span>
            <span className="setting-value">{user?.email}</span>
            <button
              onClick={() => {
                setEmail("");
                setIsEmailModalOpen(true);
              }}
            >
              編集
            </button>
          </div>

          <div className="setting-item">
            <span className="setting-label">パスワード</span>
            <span className="setting-value">********</span>
            <button onClick={() => setIsPasswordModalOpen(true)}>編集</button>
          </div>

          <div className="setting-item">
            <span className="setting-label">ニックネーム</span>
            <span className="setting-value">{user?.nickname}</span>
            <button
              onClick={() => {
                setNickname(user?.nickname || "");
                setIsNicknameModalOpen(true);
              }}
            >
              編集
            </button>
          </div>
          {user?.role !== "ADMIN" && (
            <div className="setting-item account-delete">
              <button
                className="delete-account-button"
                onClick={() => setIsDeleteAccountModalOpen(true)}
              >
                退会する
              </button>
            </div>
          )}
          {isEmailModalOpen && (
            <div className="modal-overlay">
              <div className="account-modal">
                <h3>メールアドレス変更</h3>

                <p>新しいメールアドレス</p>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                {message.type === "error" && (
                  <p className="error-message">{message.text}</p>
                )}

                <div className="account-modal-buttons">
                  <button
                    onClick={() => {
                      setEmail("");
                      setMessage({ text: "", type: "" });
                      setIsEmailModalOpen(false);
                    }}
                  >
                    キャンセル
                  </button>

                  <button className="save-button" onClick={handleUpdateEmail}>
                    保存
                  </button>
                </div>
              </div>
            </div>
          )}

          {isPasswordModalOpen && (
            <div className="modal-overlay">
              <div className="account-modal">
                <h3>パスワード変更</h3>

                <p>新しいパスワード</p>

                <input
                  type="password"
                  placeholder="6~32字の半角英数字･記号で入力"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <div className="password-note">
                  <div>
                    ※
                    英字（大文字or小文字）・数字を必ず含む、6~32字の半角英数字・記号で入力
                  </div>
                  <div>使用できる記号：! @ #</div>
                </div>

                <p>パスワード（確認）</p>

                <input
                  type="password"
                  placeholder="もう一度入力してください"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {message.type === "error" && (
                  <p className="error-message">{message.text}</p>
                )}

                <div className="account-modal-buttons">
                  <button
                    onClick={() => {
                      setPassword("");
                      setConfirmPassword("");
                      setMessage({ text: "", type: "" });
                      setIsPasswordModalOpen(false);
                    }}
                  >
                    キャンセル
                  </button>

                  <button
                    className="save-button"
                    onClick={handleUpdatePassword}
                  >
                    保存
                  </button>
                </div>
              </div>
            </div>
          )}

          {isNicknameModalOpen && (
            <div className="modal-overlay">
              <div className="account-modal">
                <h3>ニックネーム変更</h3>

                <p>新しいニックネーム(20字以内)</p>

                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                />

                {message.type === "error" && (
                  <p className="error-message">{message.text}</p>
                )}

                <div className="account-modal-buttons">
                  <button
                    onClick={() => {
                      setNickname("");
                      setMessage({ text: "", type: "" });
                      setIsNicknameModalOpen(false);
                    }}
                  >
                    キャンセル
                  </button>

                  <button
                    className="save-button"
                    onClick={handleUpdateNickname}
                  >
                    保存
                  </button>
                </div>
              </div>
            </div>
          )}

          {isDeleteAccountModalOpen && (
            <div className="modal-overlay">
              <div className="delete-modal">
                <h3>本当に退会しますか？</h3>

                {message.type === "error" && (
                  <p className="error-message">{message.text}</p>
                )}

                <div className="delete-modal-buttons">
                  <button
                    onClick={() => {
                      setMessage({ text: "", type: "" });
                      setIsDeleteAccountModalOpen(false);
                    }}
                  >
                    キャンセル
                  </button>
                  <button
                    className="delete-account-button"
                    onClick={handleDeleteAccount}
                  >
                    退会する
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="setting-card">
          <div className="setting-card-title">
            <span className="setting-icon">
              <Megaphone size={24} />
            </span>
            <h2>※未実装※メール通知設定</h2>
          </div>
          <div className="setting-item">
            <span className="setting-label">通知状態</span>
            <select className="setting-alert">
              <option value="">ON</option>
              <option value="">OFF</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Setting;
