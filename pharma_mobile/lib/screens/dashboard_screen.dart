import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../api/api_service.dart';
import 'reports_screen.dart';
import 'sales_screen.dart';
import 'login_screen.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _selectedIndex = 0;

  void _onItemTapped(int index) {
    setState(() {
      _selectedIndex = index;
    });
  }

  void _logout() async {
    final api = Provider.of<ApiService>(context, listen: false);
    await api.logout();
    if (mounted) {
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (context) => const LoginScreen()),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final api = Provider.of<ApiService>(context);
    final role = api.role ?? 'unknown';

    // Build tabs based on role
    final List<Widget> pages = [];
    final List<BottomNavigationBarItem> navItems = [];

    // Dashboard Home Tab (Common)
    pages.add(const DashboardHome());
    navItems.add(const BottomNavigationBarItem(icon: Icon(Icons.dashboard), label: 'Dashboard'));

    // Sales Tab (Admin, Pharmacist)
    if (role == 'admin' || role == 'pharmacist') {
      pages.add(const SalesScreen());
      navItems.add(const BottomNavigationBarItem(icon: Icon(Icons.point_of_sale), label: 'Sales'));
    }

    // Reports Tab (Admin, Accountant)
    if (role == 'admin' || role == 'accountant') {
      pages.add(const ReportsScreen());
      navItems.add(const BottomNavigationBarItem(icon: Icon(Icons.bar_chart), label: 'Reports'));
    }

    // Ensure selected index is within bounds if role changes or during render
    if (_selectedIndex >= pages.length) {
      _selectedIndex = 0;
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text('PharmaCore'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: _logout,
          ),
        ],
      ),
      body: pages[_selectedIndex],
      bottomNavigationBar: BottomNavigationBar(
        items: navItems,
        currentIndex: _selectedIndex,
        onTap: _onItemTapped,
        selectedItemColor: Colors.blue,
      ),
    );
  }
}

class DashboardHome extends StatelessWidget {
  const DashboardHome({super.key});

  @override
  Widget build(BuildContext context) {
    final role = Provider.of<ApiService>(context).role?.toUpperCase() ?? '';
    
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Welcome, $role', style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
          const SizedBox(height: 24),
          Expanded(
            child: GridView.count(
              crossAxisCount: 2,
              crossAxisSpacing: 16,
              mainAxisSpacing: 16,
              children: [
                _buildStatCard('Total Sales', '\$4,520', Icons.monetization_on, Colors.green),
                _buildStatCard('Prescriptions', '120', Icons.description, Colors.blue),
                _buildStatCard('Low Stock', '15', Icons.warning, Colors.orange),
                _buildStatCard('Customers', '48', Icons.people, Colors.purple),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildStatCard(String title, String value, IconData icon, Color color) {
    return Card(
      elevation: 2,
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 40, color: color),
            const SizedBox(height: 8),
            Text(value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            Text(title, style: const TextStyle(color: Colors.grey)),
          ],
        ),
      ),
    );
  }
}
