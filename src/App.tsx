import './App.css'
import AddTodo from './Componenets/AddTodo'
import TodoList from './Componenets/TodoList'
import { Layout, Typography } from 'antd'

const { Header, Content } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh', padding: '20px' }}>
      <Header style={{ background: '#fff' }}>
        <Title level={2}>My Todo App</Title>
      </Header>
      <Content style={{ marginTop: 20 }}>
        <AddTodo />
        <TodoList />
      </Content>
    </Layout>
  );
}

export default App;
