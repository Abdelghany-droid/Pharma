import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiService extends ChangeNotifier {
  static const String baseUrl = 'http://10.0.2.2:3000/api'; // Android emulator local
  String? _token;
  String? _role;

  String? get role => _role;
  bool get isAuthenticated => _token != null;

  Future<bool> login(String email, String password) async {
    try {
      // Mocking Login Logic since backend handles Firebase
      // In real scenario, make auth request to backend
      if (email.isNotEmpty && password.isNotEmpty) {
        _token = 'MOCK_TOKEN_12345';
        
        // Mock Roles Mapping
        if (email.contains('admin')) {
          _role = 'admin';
        } else if (email.contains('accountant')) {
          _role = 'accountant';
        } else {
          _role = 'pharmacist';
        }

        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('token', _token!);
        await prefs.setString('role', _role!);
        
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<void> logout() async {
    _token = null;
    _role = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
    notifyListeners();
  }

  Map<String, String> get headers {
    return {
      'Content-Type': 'application/json',
      if (_token != null) 'Authorization': 'Bearer $_token',
    };
  }
}
