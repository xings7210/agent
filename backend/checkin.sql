-- 签到记录表
DROP TABLE IF EXISTS checkin_records;
CREATE TABLE checkin_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL COMMENT '用户ID',
  checkin_date DATE NOT NULL COMMENT '签到日期',
  points_earned INT DEFAULT 10 COMMENT '获得积分',
  consecutive_days INT DEFAULT 1 COMMENT '连续签到天数',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY uk_user_date (user_id, checkin_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='签到记录表';

-- 充值记录表
DROP TABLE IF EXISTS recharge_records;
CREATE TABLE recharge_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL COMMENT '用户ID',
  order_no VARCHAR(50) UNIQUE NOT NULL COMMENT '订单号',
  amount DECIMAL(10,2) NOT NULL COMMENT '充值金额',
  bonus DECIMAL(10,2) DEFAULT 0 COMMENT '赠送金额',
  payment_method VARCHAR(20) COMMENT '支付方式',
  status TINYINT DEFAULT 1 COMMENT '状态 0失败 1成功',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='充值记录表';

-- 积分记录表
DROP TABLE IF EXISTS point_records;
CREATE TABLE point_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL COMMENT '用户ID',
  type TINYINT NOT NULL COMMENT '类型 1获得 2消耗',
  points INT NOT NULL COMMENT '积分数量',
  description VARCHAR(255) COMMENT '描述',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='积分记录表';
