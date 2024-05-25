import React from 'react';
import MonthlyChat from './MonthlyChat';
import { Row, Col } from 'react-bootstrap';
import {
  marketShare,
  totalOrder,
  totalSales,
  weeklySalesData,
  weather,
  products,
  storageStatus,
  files,
  users,
  topProducts,
  runningProjects
} from 'data/dashboard/default';

import WebApp from './WebApp';
import WhatsApp from './WhatsApp';
import TotalSales from './TotalSales';
import RunningProjects from './RunningProjects';
import StorageStatus from './StorageStatus';
import SpaceWarning from './SpaceWarning';
import BestSellingProducts from './BestSellingProducts';
import SharedFiles from './SharedFiles';
import ActiveUsers from './ActiveUsers';
import BandwidthSaved from './BandwidthSaved';
import TopProducts from './TopProducts';
import NewCustomer from './NewCustomer';
import Greetings from './greetings/Greetings';
import Total from './Total';
import Revenue from './revenue/Revenue';
import MostLeads from './most-leads/MostLeads';
import ToDoList from './TodoList';
import RecentLeads from './recent-leads/RecentLeads';

const Dashboard = () => {
  return (
    <>
      <Greetings />
      <Row className="g-2 mb-3">
        <Col md={6} xxl={3}>
          <MonthlyChat data={weeklySalesData} />
        </Col>
        <Col md={6} xxl={3}>
          <WebApp data={totalOrder} />
        </Col>
        <Col md={6} xxl={2}>
          <WhatsApp data={marketShare} radius={['100%', '87%']} />
        </Col>
        <Col md={6} xxl={2}>
          <NewCustomer data={weather} />
        </Col>
        <Col md={6} xxl={2}>
          <Total data={totalOrder} />
        </Col>
      </Row>

      <Row className="g-3 mb-3">
        <Col lg={8}>
          {/* <RunningProjects data={runningProjects} /> */}
          <Revenue/>
        </Col>
        <Col lg={4}>
          {/* <TotalSales data={totalSales} /> */}
          <MostLeads/>
        </Col>
      </Row>
      <Row className="g-3 mb-3">
        <Col lg={5}>
          <ToDoList />
        </Col>
        <Col lg={7}>
          <RecentLeads />
        </Col>
      </Row>

      {/* <Row className="g-3 mb-3">
        <Col lg={6} xl={7} xxl={8}>
          <StorageStatus className="h-lg-100" data={storageStatus} />
        </Col>
        <Col lg={6} xl={5} xxl={4}>
          <SpaceWarning />
        </Col>
      </Row>

      <Row className="g-3 mb-3">
        <Col lg={7} xl={8}>
          <BestSellingProducts products={products} />
        </Col>
        <Col lg={5} xl={4}>
          <SharedFiles files={files} className="h-lg-100" />
        </Col>
      </Row>

      <Row className="g-3">
        <Col sm={6} xxl={3}>
          <ActiveUsers className="h-100" users={users} />
        </Col>
        <Col sm={6} xxl={3} className="order-xxl-1">
          <BandwidthSaved />
        </Col>
        <Col xxl={6}>
          <TopProducts data={topProducts} className="h-100" />
        </Col>
      </Row> */}
    </>
  );
};

export default Dashboard;
