import { Header, Page, TabBar } from '../components/Layout';
import { EmptyState } from '../components/EmptyState';
import { IcSearch } from '../components/Icons';

const NotFound = () => (
  <>
    <Page>
      <Header back />
      <EmptyState icon={<IcSearch />} title="الصفحة مش موجودة" text="اللينك قديم أو مكتوب غلط." cta="رجوع للرئيسية" to="/" />
    </Page>
    <TabBar />
  </>
);

export default NotFound;
