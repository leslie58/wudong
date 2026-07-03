# -*- coding: utf-8 -*-
"""Generate all charts and diagrams for the report"""
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Arc
import numpy as np
import os

plt.rcParams['font.sans-serif'] = ['Microsoft YaHei', 'SimHei', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

CHARTS_DIR = r'D:\JD\wudong-platform\_charts'
os.makedirs(CHARTS_DIR, exist_ok=True)

COLORS = ['#2196F3', '#FF9800', '#4CAF50', '#E91E63', '#9C27B0', '#00BCD4', '#795548', '#607D8B']

def save(fig, name):
    path = os.path.join(CHARTS_DIR, name)
    fig.savefig(path, dpi=150, bbox_inches='tight', facecolor='white', edgecolor='none')
    plt.close(fig)
    print(f'  [OK] {name}')

# ============================================================
# 1. System Architecture Diagram (3-tier)
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(10, 5))
ax.set_xlim(0, 10)
ax.set_ylim(0, 6)
ax.axis('off')
ax.set_title('System Architecture - 3-Tier Design', fontsize=14, fontweight='bold', pad=20)

# Presentation tier
rect1 = FancyBboxPatch((0.5, 4.2), 9, 1.3, boxstyle="round,pad=0.1", facecolor='#E3F2FD', edgecolor='#2196F3', linewidth=2)
ax.add_patch(rect1)
ax.text(5, 5.2, 'Presentation Layer', fontsize=12, fontweight='bold', ha='center', va='center', color='#1565C0')
ax.text(5, 4.7, 'React 18 + Ant Design 5 + ECharts | Axios HTTP Client | React Router v6', fontsize=9, ha='center', va='center', color='#1976D2')

# Business tier
rect2 = FancyBboxPatch((0.5, 2.3), 9, 1.3, boxstyle="round,pad=0.1", facecolor='#FFF3E0', edgecolor='#FF9800', linewidth=2)
ax.add_patch(rect2)
ax.text(5, 3.3, 'Business Logic Layer', fontsize=12, fontweight='bold', ha='center', va='center', color='#E65100')
ax.text(5, 2.8, 'Express.js API | JWT Auth Middleware | RBAC Middleware | Operation Log Middleware', fontsize=9, ha='center', va='center', color='#F57C00')

# Data tier
rect3 = FancyBboxPatch((0.5, 0.4), 9, 1.3, boxstyle="round,pad=0.1", facecolor='#E8F5E9', edgecolor='#4CAF50', linewidth=2)
ax.add_patch(rect3)
ax.text(5, 1.4, 'Data Persistence Layer', fontsize=12, fontweight='bold', ha='center', va='center', color='#2E7D32')
ax.text(5, 0.9, 'MySQL 8.0 (TypeORM) | Redis 7.0 (Cache & Session) | Docker Compose', fontsize=9, ha='center', va='center', color='#388E3C')

# Arrows
ax.annotate('', xy=(5, 4.1), xytext=(5, 3.7), arrowprops=dict(arrowstyle='->', lw=2, color='#666'))
ax.annotate('', xy=(5, 2.2), xytext=(5, 1.8), arrowprops=dict(arrowstyle='->', lw=2, color='#666'))

save(fig, '01_architecture.png')

# ============================================================
# 2. Use Case Diagram (Admin)
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(10, 6))
ax.set_xlim(0, 10)
ax.set_ylim(0, 7)
ax.axis('off')
ax.set_title('Admin Use Case Diagram', fontsize=14, fontweight='bold', pad=15)

# Actor
ax.text(1, 5.5, 'Platform Admin', fontsize=10, ha='center', fontweight='bold', color='#333',
        bbox=dict(boxstyle='round', facecolor='#E3F2FD', edgecolor='#1976D2'))

# Use cases
cases = [
    (3, 5.8, 'User Management'),
    (3, 4.8, 'Merchant Audit'),
    (3, 3.8, 'Data Dashboard'),
    (5, 5.8, 'Homepage Ops'),
    (5, 4.8, 'Message Center'),
    (5, 3.8, 'Sys Config'),
    (7, 5.5, 'Finance Settlement'),
    (7, 4.5, 'Global Orders'),
    (7, 3.5, 'Operation Logs'),
]
for x, y, label in cases:
    ax.text(x, y, label, fontsize=8, ha='center', va='center',
            bbox=dict(boxstyle='round', facecolor='#FFF9C4', edgecolor='#F9A825', pad=0.3))

# Connections
for x, y, _ in cases:
    ax.plot([1.5, x-0.5], [5.5, y], 'k--', lw=0.8, alpha=0.5)

save(fig, '02_usecase.png')

# ============================================================
# 3. ER Diagram - Database Tables
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(11, 7))
ax.set_xlim(0, 11)
ax.set_ylim(0, 8)
ax.axis('off')
ax.set_title('Database ER Diagram - Core Tables', fontsize=14, fontweight='bold', pad=15)

tables = [
    ('admin_account', 0.3, 5.5, ['id (PK)', 'username', 'password_hash', 'role_id (FK)', 'status']),
    ('role', 2.5, 5.5, ['id (PK)', 'name', 'code', 'permissions (JSON)']),
    ('merchant_account', 5, 6, ['id (PK)', 'user_id', 'shop_name', 'module', 'status']),
    ('merchant_application', 5, 4.5, ['id (PK)', 'user_id', 'shop_name', 'status']),
    ('operation_log', 7.5, 5.5, ['id (PK)', 'operator_id', 'module', 'action_type']),
    ('financial_record', 7.5, 3.5, ['id (PK)', 'order_id', 'commission_rate', 'settlement_cycle']),
    ('homepage_banner', 0.3, 3, ['id (PK)', 'title', 'image_url', 'jump_type']),
    ('platform_announcement', 2.5, 3, ['id (PK)', 'title', 'content', 'priority']),
    ('system_message', 2.5, 1.5, ['id (PK)', 'user_id', 'message_type', 'is_read']),
    ('system_config', 5, 2, ['id (PK)', 'config_key', 'config_value', 'group_name']),
    ('activity_banner', 0.3, 1.5, ['id (PK)', 'title', 'start_time', 'end_time']),
]

for name, x, y, fields in tables:
    rect = FancyBboxPatch((x, y), 2.2, 1.2, boxstyle="round,pad=0.05", facecolor='#E8EAF6', edgecolor='#3F51B5', linewidth=1)
    ax.add_patch(rect)
    ax.text(x + 1.1, y + 1.0, name, fontsize=8, ha='center', fontweight='bold', color='#1A237E')
    for i, f in enumerate(fields[:4]):
        ax.text(x + 1.1, y + 0.75 - i * 0.2, f, fontsize=6.5, ha='center', color='#333')

# FK arrows
ax.annotate('', xy=(2.5, 6.2), xytext=(0.5, 6.2), arrowprops=dict(arrowstyle='->', lw=1, color='#666'))
ax.text(1.5, 6.4, 'FK', fontsize=7, ha='center', color='#666')

save(fig, '03_erd.png')

# ============================================================
# 4. Deployment Architecture
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(10, 5))
ax.set_xlim(0, 10)
ax.set_ylim(0, 5)
ax.axis('off')
ax.set_title('Deployment Architecture', fontsize=14, fontweight='bold', pad=15)

nodes = [
    (1, 3.5, 'Nginx\n(Reverse Proxy)', '#E3F2FD'),
    (3, 3.5, 'Admin Web\n(React SPA)', '#FFF3E0'),
    (5, 3.5, 'Public Web\n(React)', '#FFF3E0'),
    (7, 3.5, 'Mini Program\n(WeChat)', '#E8F5E9'),
    (3, 1.5, 'API Server\n(Express:7001)', '#F3E5F5'),
    (6, 1.5, 'MySQL 8.0\n(Docker)', '#FFEBEE'),
    (8, 1.5, 'Redis 7.0\n(Docker)', '#FFEBEE'),
]

for x, y, label, color in nodes:
    rect = FancyBboxPatch((x-0.6, y-0.55), 1.5, 1.2, boxstyle="round,pad=0.1", facecolor=color, edgecolor='#666', linewidth=1)
    ax.add_patch(rect)
    ax.text(x+0.15, y+0.1, label, fontsize=7.5, ha='center', va='center', fontweight='bold')

# Arrows
for src_x in [2.2, 4.2, 6.2, 8.2]:
    ax.annotate('', xy=(3.5, 2.8), xytext=(src_x, 2.9), arrowprops=dict(arrowstyle='->', lw=1, color='#999'))
ax.annotate('', xy=(6, 2.8), xytext=(3.8, 2.5), arrowprops=dict(arrowstyle='->', lw=1, color='#999'))
ax.annotate('', xy=(8, 2.8), xytext=(3.8, 2.5), arrowprops=dict(arrowstyle='->', lw=1, color='#999'))

save(fig, '04_deployment.png')

# ============================================================
# 5. Dashboard Data Bar Chart
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(8, 4.5))
categories = ['DAU', 'New Users', 'Orders', 'GMV(k yuan)']
today = [1256, 89, 234, 52.86]
this_week_avg = [1580, 89, 260, 55.09]
x = np.arange(len(categories))
w = 0.35
bars1 = ax.bar(x - w/2, today, w, label='Today', color='#2196F3', edgecolor='white')
bars2 = ax.bar(x + w/2, this_week_avg, w, label='Week Avg', color='#FF9800', edgecolor='white')
ax.set_ylabel('Value', fontsize=10)
ax.set_title('Platform Overview - Today vs Week Average', fontsize=13, fontweight='bold')
ax.set_xticks(x)
ax.set_xticklabels(categories, fontsize=10)
ax.legend(fontsize=9)
ax.grid(axis='y', alpha=0.3)
for bar in bars1: ax.text(bar.get_x()+bar.get_width()/2, bar.get_height()+5, str(bar.get_height()), ha='center', fontsize=8)
for bar in bars2: ax.text(bar.get_x()+bar.get_width()/2, bar.get_height()+5, str(bar.get_height()), ha='center', fontsize=8)
save(fig, '05_dashboard_overview.png')

# ============================================================
# 6. Order Trend Line Chart
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(8, 4))
days = ['7/1', '7/2', '7/3', '7/4', '7/5', '7/6', '7/7']
orders = [210, 245, 198, 280, 320, 290, 234]
gmv = [18.5, 22.3, 17.2, 26.8, 31.5, 27.1, 22.6]
ax2 = ax.twinx()
line1, = ax.plot(days, orders, 'o-', color='#2196F3', linewidth=2, markersize=6, label='Orders')
line2, = ax2.plot(days, gmv, 's--', color='#FF9800', linewidth=2, markersize=6, label='GMV(k)')
ax.set_ylabel('Order Count', fontsize=10, color='#2196F3')
ax2.set_ylabel('GMV (k yuan)', fontsize=10, color='#FF9800')
ax.set_title('Order Trend - Last 7 Days', fontsize=13, fontweight='bold')
lines = [line1, line2]
ax.legend(lines, [l.get_label() for l in lines], fontsize=9)
ax.grid(alpha=0.3)
save(fig, '06_order_trend.png')

# ============================================================
# 7. AI Development Efficiency Comparison
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(8.5, 4.5))
tasks = ['Scaffold', 'Entities', 'Routes', 'Pages', 'Seed Data', 'Debug', 'Report']
traditional = [5, 2.5, 5, 7, 1.5, 2.5, 5]
ai_assisted = [0.5, 0.25, 0.67, 1, 0.17, 0.5, 0.33]
x = np.arange(len(tasks))
w = 0.3
ax.bar(x - w/2, traditional, w, label='Traditional (hrs)', color='#E91E63', alpha=0.8)
ax.bar(x + w/2, ai_assisted, w, label='AI-Assisted (hrs)', color='#4CAF50', alpha=0.8)
ax.set_ylabel('Hours', fontsize=10)
ax.set_title('AI Development Efficiency Comparison', fontsize=13, fontweight='bold')
ax.set_xticks(x)
ax.set_xticklabels(tasks, fontsize=8)
ax.legend(fontsize=9)
ax.grid(axis='y', alpha=0.3)
for i in range(len(tasks)):
    ratio = traditional[i] / ai_assisted[i]
    ax.text(i, max(traditional[i], ai_assisted[i]) + 0.3, f'{ratio:.0f}x', ha='center', fontsize=8, fontweight='bold', color='#333')
save(fig, '07_ai_efficiency.png')

# ============================================================
# 8. RBAC Model Diagram
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(8, 3.5))
ax.set_xlim(0, 9)
ax.set_ylim(0, 3.5)
ax.axis('off')
ax.set_title('RBAC Permission Model', fontsize=14, fontweight='bold', pad=15)
boxes = [
    (1.5, 2.5, 'Admin User', '#E3F2FD'),
    (4, 2.5, 'Role', '#FFF3E0'),
    (6.5, 2.5, 'Permission', '#E8F5E9'),
    (1.5, 0.8, 'Example:\nSuper Admin\n-> role: super_admin\n-> permissions: [*]', '#F5F5F5'),
]
for x, y, label, color in boxes:
    rect = FancyBboxPatch((x-1, y-0.5), 2, 1, boxstyle="round,pad=0.1", facecolor=color, edgecolor='#666', linewidth=1)
    ax.add_patch(rect)
    ax.text(x, y, label, fontsize=8, ha='center', va='center', fontweight='bold')
ax.annotate('N:1', xy=(3, 2.3), fontsize=8, ha='center', color='#666')
ax.annotate('1:N', xy=(5.5, 2.3), fontsize=8, ha='center', color='#666')
ax.annotate('', xy=(3.2, 2.8), xytext=(2.8, 2.8), arrowprops=dict(arrowstyle='->', lw=1.5, color='#2196F3'))
ax.annotate('', xy=(5.8, 2.8), xytext=(5.2, 2.8), arrowprops=dict(arrowstyle='->', lw=1.5, color='#FF9800'))
save(fig, '08_rbac_model.png')

# ============================================================
# 9. Login Page Screenshot (Simulated UI)
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(7, 5))
ax.set_xlim(0, 7)
ax.set_ylim(0, 5.5)
ax.axis('off')
ax.set_title('Admin Login Page', fontsize=13, fontweight='bold', pad=10)
bg = FancyBboxPatch((0, 0), 7, 5.5, boxstyle="round,pad=0.1", facecolor='#667eea', edgecolor='none')
ax.add_patch(bg)
card = FancyBboxPatch((1.5, 0.8), 4, 3.8, boxstyle="round,pad=0.2", facecolor='white', edgecolor='#ddd', linewidth=1)
ax.add_patch(card)
ax.text(3.5, 4.2, 'Admin Login', fontsize=14, fontweight='bold', ha='center', color='#333')
ax.text(3.5, 3.5, 'Username: [          admin          ]', fontsize=9, ha='center', color='#666',
        bbox=dict(boxstyle='round', facecolor='#f5f5f5', edgecolor='#ddd'))
ax.text(3.5, 2.8, 'Password: [          ******         ]', fontsize=9, ha='center', color='#666',
        bbox=dict(boxstyle='round', facecolor='#f5f5f5', edgecolor='#ddd'))
ax.text(3.5, 2.1, '[ Next Step: SMS Verification ]', fontsize=9, ha='center', fontweight='bold', color='white',
        bbox=dict(boxstyle='round', facecolor='#1890ff', edgecolor='#1890ff', pad=0.3))
ax.text(3.5, 1.5, 'Step 1/2: Account Verification', fontsize=8, ha='center', color='#999')
save(fig, '09_login_page.png')

# ============================================================
# 10. Dashboard Page Screenshot (Simulated UI)
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(10, 5.5))
ax.set_xlim(0, 10)
ax.set_ylim(0, 5.5)
ax.axis('off')
ax.set_title('Admin Dashboard', fontsize=13, fontweight='bold', pad=10)
bg = FancyBboxPatch((0, 0), 10, 5.5, boxstyle="round,pad=0.1", facecolor='#f0f2f5', edgecolor='none')
ax.add_patch(bg)
# Sidebar
sb = FancyBboxPatch((0, 0), 1.8, 5.5, boxstyle="round,pad=0.05", facecolor='#001529', edgecolor='none')
ax.add_patch(sb)
ax.text(0.9, 5.1, 'Menu', fontsize=8, ha='center', color='white', fontweight='bold')
menu_items = ['Dashboard', 'Users', 'Merchants', 'Operations', 'Messages', 'Finance', 'Orders', 'System', 'Log']
for i, item in enumerate(menu_items):
    ax.text(0.9, 4.6 - i * 0.35, f'  {item}', fontsize=6.5, color='#aaa', ha='left', va='center')
# Stats cards
for i, (title, value, color) in enumerate([
    ('DAU', '1,256', '#1890ff'), ('New Users', '89', '#52c41a'),
    ('Orders', '234', '#fa8c16'), ('GMV', '52,860', '#eb2f96')
]):
    x = 2.3 + i * 2
    card = FancyBboxPatch((x, 4.0), 1.7, 1.2, boxstyle="round,pad=0.1", facecolor='white', edgecolor='#e8e8e8')
    ax.add_patch(card)
    ax.text(x + 0.85, 4.8, title, fontsize=7, ha='center', color='#666')
    ax.text(x + 0.85, 4.3, value, fontsize=16, ha='center', fontweight='bold', color=color)
# Chart area
chart_bg = FancyBboxPatch((2.3, 0.8), 7.2, 2.8, boxstyle="round,pad=0.1", facecolor='white', edgecolor='#e8e8e8')
ax.add_patch(chart_bg)
ax.text(5.9, 3.2, 'Order Trend Chart (ECharts)', fontsize=10, ha='center', color='#999')

save(fig, '10_dashboard_page.png')

# ============================================================
# 11. Merchant Audit Page Screenshot (Simulated UI)
# ============================================================
fig, ax = plt.subplots(1, 1, figsize=(10, 4.5))
ax.set_xlim(0, 10)
ax.set_ylim(0, 4.5)
ax.axis('off')
ax.set_title('Merchant Audit Page', fontsize=13, fontweight='bold', pad=10)
bg = FancyBboxPatch((0, 0), 10, 4.5, boxstyle="round,pad=0.1", facecolor='#f0f2f5', edgecolor='none')
ax.add_patch(bg)
s = FancyBboxPatch((0, 0), 1.8, 4.5, boxstyle="round,pad=0.05", facecolor='#001529', edgecolor='none')
ax.add_patch(s)
# Table area
tb = FancyBboxPatch((2.2, 0.8), 7.4, 3.2, boxstyle="round,pad=0.1", facecolor='white', edgecolor='#e8e8e8')
ax.add_patch(tb)
ax.text(3.5, 3.5, 'Application List', fontsize=10, ha='left', fontweight='bold', color='#333')
# Tabs
for i, (tab, active) in enumerate([('All(120)', False), ('Pending(15)', True), ('Approved(90)', False), ('Rejected(15)', False)]):
    color = '#1890ff' if active else '#666'
    ax.text(6 + i * 1.2, 3.5, tab, fontsize=7, ha='center', color=color, fontweight='bold' if active else 'normal')
# Table rows
rows = [
    'Shop Name          Module        Contact       Status        Action',
    'Miao Silver        Clothing      Zhang San     Pending       [View][Approve][Reject]',
    'Miao Feast         Food          Li Si         Pending       [View][Approve][Reject]',
    'Miao Inn           Lodging       Wang Wu       Approved      [View]',
]
for i, row in enumerate(rows):
    ax.text(2.8, 3.0 - i * 0.5, row, fontsize=7, ha='left', color='#333' if i > 0 else '#666')
save(fig, '11_audit_page.png')

print(f'\nAll {11} charts generated in {CHARTS_DIR}')
