import { useSelector } from '../../services/store';
import { Navigate } from 'react-router-dom';
import { Preloader } from '@ui';

type OnlyUnAuthProps = {
  children: React.ReactNode;
};

export const OnlyUnAuth = ({ children }: OnlyUnAuthProps) => {
  const authUser = useSelector((state) => state.user.isAuthChecked);
  const user = useSelector((state) => state.user.user);

  if (!authUser) {
    return <Preloader />;
  } else if (user) {
    return <Navigate to='/' />;
  }
  return children;
};
